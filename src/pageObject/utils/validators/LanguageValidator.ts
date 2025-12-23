import { Locator, expect } from "@playwright/test";

export async function validateTitles(
  listLocator: Locator,
  expectedTexts: string[]
) {
  for (let i = 0; i < expectedTexts.length; i++) {
    const expected = expectedTexts[i];
    if (!expected) throw new Error(`Missing expected text at index ${i}`);
    await expect(listLocator.nth(i)).toHaveText(expected);
  }
  console.log();
}