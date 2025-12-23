import { Page } from "@playwright/test";

export class ProductSelection {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  //Product name selection pop-up title
  get productPopUpTitle() { 
    return this.page.locator("//*[self::h3 or self::span][normalize-space(.)='Add to this estimate']");
    }
    
  //Product button in the Estimation modal window
  productNameSelection(productName:any) { 
    return this.page.locator(`//h2[text()="${productName}"]`);
  }
}
