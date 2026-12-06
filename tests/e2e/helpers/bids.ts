import { Page } from "@playwright/test";

export async function placeBid(page: Page, auctionId: string, amount: number) {
  console.log("[e2e] place bid", amount, "on", auctionId);
  await page.goto(`/auctions/${auctionId}`);
  await page.waitForTimeout(3500);

  const apply = page.getByRole("button", { name: "Подати заяву на участь" }).first();
  if (!(await apply.count())) {
    console.log("[e2e] apply button not found (maybe bid already placed)");
    return;
  }
  await apply.click();
  await page.waitForTimeout(1200);

  await page.fill('input[name="value.amount"]', String(amount));

  for (const name of ["rememberme", "checked2", "checked3"]) {
    const checkbox = page.locator(`input[name="${name}"]`);
    if (await checkbox.count()) {
      await checkbox.check({ force: true }).catch(() => undefined);
    }
  }

  await page.getByRole("button", { name: "Надіслати" }).click();
  await page.waitForTimeout(4000);
  console.log("[e2e] bid submitted");
}

// Адмін кваліфікує всі подані пропозиції через API (той самий PATCH, що й кнопка UI).
// Вікно кваліфікації дуже коротке, тому API надійніше для E2E.
export async function qualifyAllBids(page: Page, auctionId: string) {
  const session = await page.request.get("/prozorrosale/user/session-auth");
  const auth = await session.json();
  const token = auth.token;
  const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };

  const list = await page.request.get(
    `/api/cdb3/procedures/${auctionId}/privatebids`,
    { headers }
  );
  const payload = await list.json();
  const bids = payload.data || [];
  console.log("[e2e] bids to qualify:", bids.length);

  for (const bid of bids) {
    const res = await page.request.patch(
      `/api/cdb3/procedures/${auctionId}/bid/${bid.id}/status`,
      { headers, data: { status: "active" } }
    );
    console.log("[e2e] qualify", bid.id, res.status());
  }
}
