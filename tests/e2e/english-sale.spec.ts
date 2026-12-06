import { test, expect } from "@playwright/test";
import path from "path";
import { USERS } from "./helpers/users";
import { ensureUserPassword, login, logout } from "./helpers/auth";
import { setAuctionStartInFiveMinutes } from "./helpers/date";
import { placeBid, qualifyAllBids } from "./helpers/bids";
import { waitForAuctionStart, waitForAuctionEnd } from "./helpers/wait";
import {
  expectNoReactError,
  fillAccountsForm,
  fillItemForm,
  fillMainForm,
  openEnglishSaleForm,
  saveDraft,
  uploadDocument,
} from "./helpers/auction";

test.describe.configure({ mode: "serial" });

test.beforeEach(async ({ page }) => {
  // Прибираємо модальні alert(), щоб фонові "Failed to fetch" не блокували UI.
  await page.addInitScript(() => {
    // @ts-expect-error browser context
    window.alert = (msg: string) => console.log("[alert]", msg);
  });
});

let draftTitle = "";
let auctionId = "";

// Фаза 1: організатор створює чернетку аукціону "Продаж майна (англійський)".
test("English sale — phase 1: create draft", async ({ page }) => {
  test.setTimeout(30 * 60_000);
  page.on("dialog", (dialog) => dialog.accept());

  // Пароль організатора задаємо через admin UI (id 99).
  await ensureUserPassword(page, USERS.org.id, USERS.org.password);

  await login(page, USERS.org.email, USERS.org.password);
  await expect(page).toHaveURL(/\/$/);

  const title = `E2E English Sale ${Date.now()}`;
  draftTitle = title;
  const lotId = `E2E-${Date.now()}`;

  await openEnglishSaleForm(page);
  await fillMainForm(page, title, lotId);
  await fillItemForm(page);
  await fillAccountsForm(page);

  const fixture = path.join(__dirname, "fixtures", "test-doc.pdf");
  await uploadDocument(page, "Ілюстрації", fixture);
  await uploadDocument(page, "Технічні специфікації", fixture);
  await expectNoReactError(page);

  await saveDraft(page);
  await expectNoReactError(page);

  await page.screenshot({
    path: "/tmp/opencode/e2e-english-draft.png",
    fullPage: true,
  });

  // Перевіряємо, що чернетка з'явилася у списку.
  await page.goto("/site/cdb3/drafts");
  await page.waitForTimeout(2500);
  await expect(page.locator("body")).toContainText(title);
});

// Фаза 2: редагування чернетки → публікація → сторінка аукціону.
test("English sale — phase 2: publish draft", async ({ page }) => {
  test.setTimeout(15 * 60_000);
  page.on("dialog", (dialog) => {
    console.log("dialog:", dialog.message());
    dialog.accept();
  });

  await login(page, USERS.org.email, USERS.org.password);
  await expect(page).toHaveURL(/\/$/);

  await page.goto("/site/cdb3/drafts");
  await page.waitForTimeout(2500);

  console.log("phase 2 draftTitle:", draftTitle);
  const editButtons = page.locator('button[aria-label="Edit"]');
  console.log("draft edit buttons:", await editButtons.count());
  await editButtons.first().click();
  await page.waitForTimeout(2500);
  console.log("draft edit opened:", page.url());

  console.log("waiting title input...");
  const titleInput = page.locator('input[name="title.uk_UA"]');
  await titleInput.waitFor({ state: "visible", timeout: 20000 });
  console.log("title input visible");
  const openedTitle = await titleInput.inputValue();
  console.log("opened title:", openedTitle);
  expect(openedTitle).toMatch(/E2E English Sale/);
  draftTitle = openedTitle;

  // Оновлюємо старт, щоб він був у майбутньому на момент публікації.
  console.log("resetting start date...");
  await setAuctionStartInFiveMinutes(page);
  console.log("start date set");

  // Публікація доступна лише на кроці "docs" — проходимо Далі.
  for (let i = 0; i < 3; i++) {
    await page.getByRole("button", { name: "Далі", exact: true }).click();
    await page.waitForTimeout(1200);
  }
  console.log("on docs step");

  console.log("publishing...");
  await page
    .getByRole("button", { name: "Затвердити та опублікувати в ЦБД", exact: true })
    .click();
  console.log("publish clicked");

  // Після успіху застосунок робить alert і переходить на /site/cdb3/{id}.
  await page.waitForURL(/\/(?:site\/cdb3|auctions)\/[a-f0-9]{24}/, {
    timeout: 120_000,
  });
  auctionId = (page.url().match(/([a-f0-9]{24})$/) || [])[1] || "";
  console.log("published auction:", auctionId);
  expect(auctionId).toMatch(/^[a-f0-9]{24}$/);

  await page.waitForTimeout(2000);
  await expectNoReactError(page);
  await page.screenshot({
    path: "/tmp/opencode/e2e-english-published.png",
    fullPage: true,
  });
});

test("English sale — phase 3: bids from two members", async ({ page }) => {
  test.setTimeout(15 * 60_000);
  page.on("dialog", (dialog) => {
    console.log("dialog:", dialog.message());
    dialog.accept();
  });

  await ensureUserPassword(page, USERS.memb1.id, USERS.memb1.password);
  await ensureUserPassword(page, USERS.memb2.id, USERS.memb2.password);

  await login(page, USERS.memb1.email, USERS.memb1.password);
  await placeBid(page, auctionId, 1010);
  await logout(page);

  await login(page, USERS.memb2.email, USERS.memb2.password);
  await placeBid(page, auctionId, 1020);
  await logout(page);
});

test("English sale — phase 4: admin qualifies, auction runs", async ({ page, browser }) => {
  test.setTimeout(40 * 60_000);
  page.on("dialog", (dialog) => {
    console.log("dialog:", dialog.message());
    dialog.accept();
  });

  await login(page, USERS.admin.email, USERS.admin.password);
  await page.goto(`/auctions/${auctionId}`);
  await page.waitForTimeout(4000);

  const proposalsTab = page.getByRole("tab", { name: /ПРОПОЗИЦІЇ/ });
  if (await proposalsTab.count()) {
    await proposalsTab.first().click();
    await page.waitForTimeout(2000);
  }

  await qualifyAllBids(page, auctionId);

  await waitForAuctionStart(page, auctionId);
  await logout(page);

  // Перевірка кнопок участі під учасником.
  await login(page, USERS.memb1.email, USERS.memb1.password);
  await page.goto(`/auctions/${auctionId}`);
  await page.waitForTimeout(3500);
  console.log("member active body:", (await page.locator("body").innerText()).slice(0, 1200));
  console.log(
    "member active buttons:",
    (await page.locator("button").allInnerTexts()).filter(Boolean).slice(0, 30)
  );
  await page.screenshot({
    path: "/tmp/opencode/e2e-auction-active-member.png",
    fullPage: true,
  });

  // Тримаємо сесію переможця (memb2) напоготові, щоб встигнути підписати протокол.
  const winnerContext = await browser.newContext();
  const winnerPage = await winnerContext.newPage();
  await winnerPage.addInitScript(() => {
    // @ts-expect-error browser context
    window.alert = (msg: string) => console.log("[winner alert]", msg);
  });
  winnerPage.on("dialog", (dialog) => dialog.accept());
  await login(winnerPage, USERS.memb2.email, USERS.memb2.password);
  await winnerPage.goto(`/auctions/${auctionId}`);
  await winnerPage.waitForTimeout(2000);

  const finalStatus = await waitForAuctionEnd(page, auctionId, 20);
  console.log("final status:", finalStatus);
  await logout(page);

  // Одразу після завершення — протокол (вікно ~30 с).
  await login(page, USERS.org.email, USERS.org.password);
  await page.goto(`/auctions/${auctionId}`);
  await page.waitForTimeout(2500);
  const protocolBtn = page.getByRole("button", {
    name: "Завантажити/оновити протокол",
    exact: true,
  });
  console.log("protocol button:", await protocolBtn.count());
  if (await protocolBtn.count()) {
    await protocolBtn.click();
    await page.waitForTimeout(1500);
    const dialog = page
      .locator('[role="dialog"]')
      .filter({ hasText: "Протокол аукціону" })
      .last();
    const fixture = path.join(__dirname, "fixtures", "test-doc.pdf");
    await dialog.locator('input[type="file"]').first().setInputFiles(fixture);
    await page.waitForTimeout(1500);
    await dialog.getByRole("button", { name: "Надіслати" }).click();
    await page.waitForTimeout(4000);
  }

  console.log(
    "after protocol buttons:",
    (await page.locator("button").allInnerTexts()).filter(Boolean).slice(0, 50)
  );
  await page.screenshot({
    path: "/tmp/opencode/e2e-after-protocol-auto.png",
    fullPage: true,
  });

  // Переможець підписує протокол.
  await winnerPage.reload();
  await winnerPage.waitForTimeout(2000);
  const winnerButtons = (await winnerPage.locator("button").allInnerTexts()).filter(Boolean);
  console.log("winner buttons:", winnerButtons.slice(0, 50));
  const winnerProtocol = winnerPage.getByRole("button", {
    name: "Завантажити протокол",
    exact: true,
  });
  console.log("winner protocol button:", await winnerProtocol.count());
  if (await winnerProtocol.count()) {
    await winnerProtocol.click();
    await winnerPage.waitForTimeout(1200);
    const wdlg = winnerPage
      .locator('[role="dialog"]')
      .filter({ hasText: "Протокол аукціону" })
      .last();
    const inputs = wdlg.locator('input[type="file"]');
    const n = await inputs.count();
    const fixture = path.join(__dirname, "fixtures", "test-doc.pdf");
    for (let i = 0; i < n; i++) {
      await inputs.nth(i).setInputFiles(fixture).catch(() => undefined);
    }
    await winnerPage.waitForTimeout(1500);
    await wdlg.getByRole("button", { name: "Надіслати" }).click();
    await winnerPage.waitForTimeout(3500);
    console.log(
      "winner after protocol body:",
      (await winnerPage.locator("body").innerText()).slice(-800)
    );
  }
  await winnerPage.screenshot({
    path: "/tmp/opencode/e2e-winner-sign.png",
    fullPage: true,
  });
  await winnerContext.close();
});

// Фаза 5: протокол → договір → завершення.
// Блокер: після завершення аукціону період підписання протоколу — лише ~30 с.
// Потрібно: polling статусу кожні 3 с, негайний upload протоколу org'ом,
// підпис переможцем, далі договір і завершення. UI-кнопки підпису ще уточнюємо.
test.fixme("English sale — phase 5: protocol → contract → finish", async ({ page }) => {
  // 16. org → «Завантажити/оновити протокол» → upload PDF → «Надіслати»
  // 17. winner (memb2) → підписати протокол (період ~30 с)
  // 18. org → додати договір + інформацію про договір
  // 19. підтвердити договір
  // 20. завершити аукціон
});
