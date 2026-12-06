import { Page, expect } from "@playwright/test";
import { setAuctionStartInFiveMinutes } from "./date";

export async function openEnglishSaleForm(page: Page) {
  console.log("[e2e] open english sale form");
  await page.goto("/");
  await page.getByRole("button", { name: "Додати аукціон" }).first().click();
  await page.waitForTimeout(800);

  await page
    .getByRole("button", { name: "Процедура продажу майна", exact: true })
    .click();
  await page.waitForTimeout(1500);

  // Fast mode
  await page.locator("#sellingMethod").click();
  await page.waitForTimeout(300);
  await page.getByRole("option", { name: "basicSell-english-fast", exact: true }).click();
  await page.waitForTimeout(300);
}

export async function fillMainForm(page: Page, title: string, lotId: string) {
  console.log("[e2e] fill main form");
  await page.fill('input[name="title.uk_UA"]', title);
  await page.fill('textarea[name="description.uk_UA"]', "E2E test auction description");
  await page.fill('input[name="lotId"]', lotId);
  await page.fill('input[name="value.amount"]', "1000");
  await page.fill('input[name="minimalStep.amount"]', "10");
  await page.fill('input[name="guarantee.amount"]', "100");
  await page.fill(
    'textarea[name="x_documentRequirements.uk_UA"]',
    "E2E document requirements"
  );
  await page.fill('textarea[name="accessDetails.uk_UA"]', "E2E access details");

  await setAuctionStartInFiveMinutes(page);
  await page.getByRole("button", { name: "Далі", exact: true }).click();
  await page.waitForTimeout(1200);
}

async function selectTreeValue(page: Page, label: string, text: RegExp) {
  await page.locator("label", { hasText: label }).first().click();
  await page.waitForTimeout(700);
  const dialog = page.locator('[role="dialog"]').last();
  await dialog.getByText(text).last().click({ force: true });
  await page.waitForTimeout(600);
}

export async function fillItemForm(page: Page) {
  console.log("[e2e] fill item form");
  await page.fill('input[name="items.0.quantity"]', "1");
  await page.fill('input[name="items.0.unit.code"]', "H87");
  await page.fill(
    'textarea[name="items.0.description.uk_UA"]',
    "E2E item description"
  );

  await selectTreeValue(page, "Класифікатор", /^03000000-1 - /);
  await selectTreeValue(
    page,
    "Код об’єктів адміністративно-територіального устрою України",
    /^1200000000 - /
  );

  await page.fill('input[name="items.0.address.streetAddress.uk_UA"]', "вул. Тестова 1");
  await page.fill('input[name="items.0.address.locality.uk_UA"]', "Київ");
  await page.fill('input[name="items.0.address.postalCode"]', "01001");

  // Область (MUI Select)
  await page.locator('[id="items.0.address.region.uk_UA"]').click();
  await page.waitForTimeout(300);
  await page.getByRole("option", { name: "Київська" }).first().click();

  // Стан державної реєстрації (MUI Select)
  await page.locator('[id="items.0.registrationDetails.registrationStatus"]').click();
  await page.waitForTimeout(300);
  await page.getByRole("option", { name: "Не зареєстровано" }).first().click();

  await page.getByRole("button", { name: "Далі", exact: true }).click();
  await page.waitForTimeout(1500);
}

export async function fillAccountsForm(page: Page) {
  await page.fill('input[name="bankAccounts.0.accounts.0.bankName.uk_UA"]', "Тестовий банк");
  await page.fill(
    'input[name="bankAccounts.0.accounts.0.accountIdentifications.3.id"]',
    "UA123456789012345678901234567"
  );
  await page.fill(
    'input[name="bankAccounts.0.accounts.0.paymentPurpose.uk_UA"]',
    "Гарантійний внесок"
  );

  await page.locator('[id="bankAccounts.0.accounts.0.accountHolder.identifier.scheme"]').click();
  await page.waitForTimeout(300);
  await page.getByRole("option").first().click();

  await page.fill(
    'input[name="bankAccounts.0.accounts.0.accountHolder.identifier.id"]',
    "12345678"
  );
  await page.fill(
    'input[name="bankAccounts.0.accounts.0.accountHolder.identifier.legalName.uk_UA"]',
    "ТЕСТОВИЙ КЕРІВНИК"
  );

  await page.getByRole("button", { name: "Далі", exact: true }).click();
  await page.waitForTimeout(1500);
}

export async function uploadDocument(page: Page, title: string, filePath: string) {
  const titleEl = page.getByText(title, { exact: true }).first();
  const container = titleEl
    .locator('xpath=ancestor::div[contains(@class,"MuiGrid-container")]')
    .last();
  const input = container.locator('input[type="file"]').first();
  await input.setInputFiles(filePath);
  await page.waitForTimeout(1500);
}

export async function saveDraft(page: Page) {
  console.log("[e2e] save draft");
  await page
    .getByRole("button", { name: "Зберегти як чернетку", exact: true })
    .click();
  await page.waitForTimeout(2000);
}

export async function expectNoReactError(page: Page) {
  await expect(page.locator("body")).not.toContainText("Cannot read properties");
  await expect(page.locator("body")).not.toContainText("ERROR");
}
