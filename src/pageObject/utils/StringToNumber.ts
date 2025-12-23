import { Locator } from "@playwright/test";

export class StringToNumber {
  /* static getPrice(costDetails: Locator) {
    throw new Error("Method not implemented.");
  } */
  //String to number action
  static parsePrice(text: string): number {
    const cleaned = text.replace(/[^0-9.]/g, "");
    return parseFloat(cleaned);
  }

  //Price parsing from string to int
  async getPrice(locator:Locator): Promise<{ raw: string; value: number }> {
  const rawText = await locator.innerText();
  return { raw: rawText, value: StringToNumber.parsePrice(rawText) };
}
  }

