import { Page } from "@playwright/test";

// Відкриває MUI DateTimePicker і ставить найближчий слот +5 хвилин.
export async function setAuctionStartInFiveMinutes(page: Page) {
  const dateInput = page
    .locator('label:has-text("Дата проведення аукціону")')
    .locator("xpath=following::input[1]");

  const now = new Date();
  let targetMin = Math.ceil((now.getMinutes() + 5) / 5) * 5;
  let targetHour = now.getHours();
  if (targetMin >= 60) {
    targetMin -= 60;
    targetHour = (targetHour + 1) % 24;
  }

  await dateInput.click();
  await page.waitForTimeout(500);

  let dialog = page.locator('[role="dialog"]').last();

  // Якщо потрібна наступна година — змінюємо її спочатку.
  if (targetHour !== now.getHours()) {
    await dialog.locator("button").nth(2).click();
    await page.waitForTimeout(300);
    await dialog.getByText(String(targetHour), { exact: true }).last().click({ force: true });
    await page.waitForTimeout(400);
    // після вибору години діалог може закритися — відкриваємо знову
    if ((await page.locator('[role="dialog"]').count()) === 0) {
      await dateInput.click();
      await page.waitForTimeout(400);
    }
    dialog = page.locator('[role="dialog"]').last();
  }

  const minuteLabel = String(targetMin).padStart(2, "0");
  await dialog.locator("button").nth(3).click();
  await page.waitForTimeout(300);
  await dialog.getByText(minuteLabel, { exact: true }).last().click({ force: true });
  await page.waitForTimeout(400);

  // Якщо діалог ще відкритий — підтверджуємо.
  if ((await page.locator('[role="dialog"]').count()) > 0) {
    const ok = page.locator('[role="dialog"]').last().getByRole("button", { name: "OK" });
    if (await ok.count()) await ok.click();
  }

  await page.waitForTimeout(300);
  return dateInput.inputValue();
}
