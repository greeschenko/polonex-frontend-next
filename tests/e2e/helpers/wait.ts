import { Page } from "@playwright/test";

function parseUaDate(value: string): Date | null {
  const m = value.match(/(\d{2})\.(\d{2})\.(\d{4})\s+(\d{2}):(\d{2}):(\d{2})/);
  if (!m) return null;
  return new Date(
    Number(m[3]),
    Number(m[2]) - 1,
    Number(m[1]),
    Number(m[4]),
    Number(m[5]),
    Number(m[6])
  );
}

// Чекає, доки настане "Період аукціону" зі сторінки аукціону.
export async function waitForAuctionStart(page: Page, auctionId: string) {
  await page.goto(`/auctions/${auctionId}`);
  await page.waitForTimeout(2500);
  const body = await page.locator("body").innerText();
  const m = body.match(/Період аукціону[\s\S]*?з\s+(\d{2}\.\d{2}\.\d{4}\s+\d{2}:\d{2}:\d{2})/);
  const start = m ? parseUaDate(m[1]) : null;
  if (!start) {
    console.log("[e2e] auction start time not found, waiting 5 min");
    await page.waitForTimeout(5 * 60_000);
    return;
  }
  const waitMs = start.getTime() - Date.now() + 5000;
  console.log("[e2e] auction starts at", start.toISOString(), "wait", Math.round(waitMs / 1000), "s");
  if (waitMs > 0) await page.waitForTimeout(waitMs);
  await page.reload();
  await page.waitForTimeout(2500);
}

// Чекає завершення аукціону: поки у тексті немає ознак завершення.
export async function waitForAuctionEnd(page: Page, auctionId: string, maxMinutes = 20) {
  const deadline = Date.now() + maxMinutes * 60_000;
  while (Date.now() < deadline) {
    const res = await page.request.get(`/api/cdb3/procedures/${auctionId}`);
    if (res.ok()) {
      const json = await res.json();
      const status = json?.data?.status || "";
      console.log("[e2e] auction status:", status);
      if (status && status !== "active_auction") {
        console.log("[e2e] auction finished with status:", status);
        return status;
      }
    }
    await page.waitForTimeout(30_000);
  }
  throw new Error("Auction did not finish within " + maxMinutes + " minutes");
}
