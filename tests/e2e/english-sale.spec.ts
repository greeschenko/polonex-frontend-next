import { test, expect } from "@playwright/test";
import path from "path";
import { USERS } from "./helpers/users";
import { ensureUserPassword, login, logout } from "./helpers/auth";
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

// Фаза 1: організатор створює чернетку аукціону "Продаж майна (англійський)".
test("English sale — phase 1: create draft", async ({ page }) => {
  test.setTimeout(30 * 60_000);
  page.on("dialog", (dialog) => dialog.accept());

  // Пароль організатора задаємо через admin UI (id 99).
  await ensureUserPassword(page, USERS.org.id, USERS.org.password);

  await login(page, USERS.org.email, USERS.org.password);
  await expect(page).toHaveURL(/\/$/);

  const title = `E2E English Sale ${Date.now()}`;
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

// Фаза 2–5: публікація, ставки, підтвердження, протокол, договір, завершення.
// Реалізуємо наступними кроками (селектори вже частково перевірені).
test.fixme("English sale — phases 2–5: publish → bids → protocol → contract", async ({ page }) => {
  // 7.  drafts list → edit our draft
  // 8.  edit → publish
  // 9.  verify auction page
  // 10. logout org
  // 11. login memb1 → place bid → logout
  // 12. login memb2 → place bid → logout
  // 13. login admin → confirm both participants
  // 14. wait for auction start (+5 min) → check bid buttons
  // 15. wait for auction end
  // 16. login org → download/confirm protocol
  // 17. add contract + contract info → confirm contract
  // 18. finish auction
});
