import { Page, expect } from "@playwright/test";
import { USERS } from "./users";

const CAPTCHA = process.env.ACCEPTANCE_CAPTCHA || "testme";

export async function login(page: Page, email: string, password: string) {
  console.log("[e2e] login", email);
  await page.goto("/prozorrosale/user/login");
  await page.fill('input[name="LoginForm[username]"]', email);
  await page.fill('input[name="LoginForm[password]"]', password);
  if (await page.locator('input[name="LoginForm[verifyCode]"]').count()) {
    await page.fill('input[name="LoginForm[verifyCode]"]', CAPTCHA);
  }
  await page.locator('button[type="submit"]').first().click();
  await expect(page).toHaveURL(/\/$/);
  console.log("[e2e] logged in", email);
}

export async function logout(page: Page) {
  await page.goto("/prozorrosale/user/logout");
  await expect(page).toHaveURL(/\/$/);
}

// Адмін через UI змінює пароль користувачу (id 99 / 7 / 8).
export async function ensureUserPassword(page: Page, userId: number, password: string) {
  console.log("[e2e] ensure password for", userId);
  await login(page, USERS.admin.email, USERS.admin.password);
  await page.goto(`/prozorrosale/user/resetpass?id=${userId}`);
  await page.fill('input[name="User[newpassword]"]', password);
  await page.fill('input[name="User[newpasswordre]"]', password);
  await page.getByRole("button", { name: "Змінити пароль" }).click();
  await expect(page).toHaveURL(new RegExp(`/prozorrosale/user/profile\\?id=${userId}`));
  console.log("[e2e] password set for", userId);
  await logout(page);
}
