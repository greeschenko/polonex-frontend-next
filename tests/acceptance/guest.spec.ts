import { test, expect } from "@playwright/test";
import { isNext, shot } from "./helpers";

test.describe("guest flows", () => {
  test("landing: header and footer", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("body")).toContainText("Увійти");
    await expect(page.locator("body")).toContainText("Контакти");
    await shot(page, "01-landing");
  });

  test("registry opens from the landing menu", async ({ page }) => {
    await page.goto("/");
    await page.locator("text=Реєстри").first().click();

    if (isNext()) {
      await expect(page).toHaveURL(/\/register$/);
    }
    await expect(page.locator("body")).toContainText("Реєстр");
    await page.waitForTimeout(1000);
    await shot(page, "02-registry");
  });

  test("login button opens PHP login form", async ({ page }) => {
    await page.goto("/");
    await page.locator("text=Увійти").first().click();
    await expect(page).toHaveURL(/\/prozorrosale\/user\/login/);
    await expect(page.locator('input[name="LoginForm[username]"]')).toBeVisible();
    await expect(page.locator('input[name="LoginForm[password]"]')).toBeVisible();
    await shot(page, "03-login");
  });

  test("auction detail renders main blocks", async ({ page, request }) => {
    const res = await request.get("/api/cdb3/procedures?limit=1&offset=0");
    expect(res.ok()).toBeTruthy();
    const payload = await res.json();
    const id = payload?.data?.[0]?.id;
    expect(id).toBeTruthy();

    await page.goto(isNext() ? `/auctions/${id}` : `/site/cdb3/${id}`);
    await expect(page.locator("body")).toContainText("Документи");
    await expect(page.locator("body")).toContainText("Організатор");
    await page.waitForTimeout(1000);
    await shot(page, "04-auction-detail");
  });

  test("SEO registry pages", async ({ page }) => {
    test.skip(!isNext(), "clean SEO registry URLs exist only in Next");

    for (const [path, marker, name] of [
      ["/registry", "Реєстр", "05-registry-hub"],
      ["/registry/objects", "Об'єкти", "06-registry-objects"],
      ["/registry/assets", "Активи", "07-registry-assets"],
      ["/registry/announcements", "Оголошення", "08-registry-announcements"],
    ] as const) {
      await page.goto(path);
      await expect(page.locator("body")).toContainText(marker);
      await shot(page, name);
    }
  });


  test("registry lists return real data and open details", async ({ page }) => {
    test.skip(!isNext(), "clean registry URLs exist only in Next");

    for (const slug of ["objects", "assets", "announcements", "executions", "redemptions"]) {
      await page.goto(`/registry/${slug}`);
      await expect(page.locator("body")).toContainText(/Знайдено:\s*\d+/);

      const link = page.locator(`a[href^="/registry/${slug}/"]`).first();
      if (await link.count()) {
        await link.click();
        await expect(page).toHaveURL(new RegExp(`/registry/${slug}/`));
        await expect(page.locator("body")).toContainText(/Опис|Документи/);
        await page.waitForTimeout(500);
        await shot(page, `10-${slug}-detail`);
      }
    }
  });

  test("register sections switch without React errors", async ({ page }) => {
    test.skip(!isNext(), "register sections exist only in Next");

    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));

    await page.goto("/register");
    const tabs = [
      ["Заявки", "leaserequest"],
      ["Дії", "leaseaction"],
      ["Договори", "leasecontracts"],
      ["Об'єкти МП", "assets"],
    ] as const;

    for (const [label, section] of tabs) {
      await page.getByRole("button", { name: label, exact: true }).first().click();
      await expect(page).toHaveURL(new RegExp(`/register\\?section=${section}`));
      await expect(page.locator("body")).not.toContainText("Cannot read properties");
      await expect(page.locator("body")).not.toContainText("ERROR");
    }

    expect(errors).toEqual([]);
  });

  test("meta tags and Binotel widget", async ({ page }) => {
    await page.goto("/");
    const html = await page.content();
    expect(html).toContain("widgets.binotel.com");
    expect(html).toContain('name="viewport"');
    expect(html).toContain("initial-scale=1.0");
    expect(html).toContain("X-UA-Compatible");
    await expect(page).toHaveTitle(/Polonex/);

    await page.goto("/site/cdb3/dashboard");
    await expect(page).toHaveTitle(/Polonex/);
  });

  test("legacy URLs redirect with 301", async ({ request }) => {
    test.skip(!isNext(), "301 redirects exist only in Next");
    const res = await request.get("/site/cdb3/auctions", { maxRedirects: 0 });
    expect(res.status()).toBe(301);
    expect(res.headers()["location"]).toContain("/auctions");
  });
});
