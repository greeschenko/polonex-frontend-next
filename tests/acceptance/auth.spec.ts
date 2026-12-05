import { test, expect } from "@playwright/test";
import { isNext, shot } from "./helpers";

const USER = process.env.ACCEPTANCE_USER || "admin@admin.a";
const PASS = process.env.ACCEPTANCE_PASS || "adminpass";
const CAPTCHA = process.env.ACCEPTANCE_CAPTCHA || "testme";

test.describe("authentication", () => {
  test("login updates the header (PHP session reflected)", async ({ page }) => {
    await page.goto("/prozorrosale/user/login");
    await page.fill('input[name="LoginForm[username]"]', USER);
    await page.fill('input[name="LoginForm[password]"]', PASS);
    if (await page.locator('input[name="LoginForm[verifyCode]"]').count()) {
      await page.fill('input[name="LoginForm[verifyCode]"]', CAPTCHA);
    }
    await page.locator('button[type="submit"]').first().click();

    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("body")).not.toContainText("Увійти");

    if (isNext()) {
      await expect(page.locator("body")).toContainText(USER);
      // React-style UserMenu: email button opens a dropdown.
      await page.locator(`button:has-text("${USER}")`).first().click();
      await expect(page.locator("text=Особистий профіль")).toBeVisible();
    }

    const session = await page.request.get("/prozorrosale/user/session-auth");
    expect(session.status()).toBe(200);

    await page.waitForTimeout(1000);
    await shot(page, "09-authenticated-landing");
  });
});
