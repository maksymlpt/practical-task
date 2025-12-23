import { expect, Page } from "@playwright/test";

export class CloudStorageSection {
  protected readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  //Cloud Storage title
  get cloudStorageTitle() {
    return this.page.locator('//h1[text()="Cloud Storage"]');
  }

  selectLocationType (locationType:any){
    locationType = this.page.locator(`li[role='option'][data-value="${locationType}"]`);
    this.page.locator("div[role='combobox'][aria-labelledby='ucc-3']").click();
    expect (locationType).toHaveCount(1)
    locationType.click();
  }
}
