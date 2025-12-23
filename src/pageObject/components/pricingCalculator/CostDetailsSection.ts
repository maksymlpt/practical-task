import { Page, expect } from "@playwright/test";
import fs from "fs";
import os from "os";
import path from "path";

export class CostDetailsSection {
  protected readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  //Cost details section
  get costDetilsSectionElement(){
    return this.page.locator("//div[contains(@class, 'uMSQA') and @jsname='Olpjye']");
  }

  async checkCostDetailsSection(): Promise<void> {
  await expect(this.costDetilsSectionElement).toHaveCount(1);
  }

  //Product price in Cost Details section
   productPrice(productName: any) {
    return this.page.locator(`//div[contains(@class,"KgqeZe")][.//div[contains(@class,"W42XEf")][contains(normalize-space(.),"${productName}")]]//label`);
  }
  
 //General Estimated Cost
 get generalEstimatedCost() {
    return this.page.locator('label.gt0C8e.MyvX5d.D0aEmf');
    }

    get downloadCSVbutton() {
    return this.page.locator('[aria-label="Download estimate as .csv"]');
  }

  //Download action
  async downloadCsv(): Promise<string> {
    const [download] = await Promise.all([
      this.page.waitForEvent("download"),
      this.downloadCSVbutton.click(),
    ]);
    //Create a temporary folder for this test
    const tmpDir = await fs.promises.mkdtemp(path.join(os.tmpdir(), "gcp-calc-"));
    //Build the full path where the CSV will be saved
    const filePath = path.join(tmpDir, download.suggestedFilename());
    //Save the downloaded file to disk
    await download.saveAs(filePath);
    //Verify that the file exists
    await expect(fs.promises.stat(filePath)).resolves.toBeTruthy();
    //Confirm the file extension is .csv
    expect(path.extname(filePath).toLowerCase()).toBe(".csv");
    return filePath;
  }
}
