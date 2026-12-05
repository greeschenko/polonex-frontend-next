import { Page } from "@playwright/test";
import fs from "fs";
import path from "path";

export const LABEL = process.env.ACCEPTANCE_LABEL || "next";

export async function shot(page: Page, name: string) {
  const dir = path.join("tests", "screenshots", LABEL);
  fs.mkdirSync(dir, { recursive: true });
  await page.screenshot({
    path: path.join(dir, `${name}.png`),
    fullPage: true,
  });
}

export function isNext(): boolean {
  return LABEL === "next";
}
