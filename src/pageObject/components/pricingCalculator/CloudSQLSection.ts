import { Page } from "@playwright/test";

export class CloudSQLSection {
  protected readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  //Cloud SQL edition selection
  get enterpricePlusEditionButton() {
    return this.page.locator('//label[text()="Enterprise Plus"]');
  }

  //Select Service Type
   serviceTypeSelection (type: 'MySQL' | 'PostgreSQL' | 'SQL Server') {
    this.page.locator ("//div[contains(@class, 'rHGeGc-O1htCb-H9tDt xtZuyc') and @jsname='HeRlU']").click();
    this.page.locator (`//span[normalize-space()="${type}"]/ancestor::li[@role='option']`).click();
  }

  get validationErrorForMaxCPU() {
    return this.page.locator("//span[text()='Value needs to be greater than or equal to 1 and less than or equal to 96']");
  }  
}
  
