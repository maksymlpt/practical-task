import { Page } from "@playwright/test";

export class ChoosingGoogleCoudPage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  //Welcome text on the page
  get welcomeText() {
    return this.page.locator('//div[text()="Welcome to the new way to cloud"]');
  }
}
