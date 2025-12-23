import { Locator, Page } from "@playwright/test";

type Opts = { isMobile?: boolean };

export class HeaderComponents {
  protected readonly page: Page;
  private readonly isMobile: boolean;
  

  constructor(page: Page, opts: Opts = {}) {
    this.page = page;
    this.isMobile = !!opts.isMobile;
  }

  //mobile menu button
  menuButtonMobile(): Locator {
    return this.page.locator('//button[text()="menu"]');
  }
  
  //PRICING SECTION
  // Pricing button on the home page header
  
  headerLink(headerName: any): Locator {
    if (this.isMobile) { 
      //Mobile version locator
      return this.page.locator(`//li[.//a[.//span[normalize-space(.)='${headerName}']]]//button[normalize-space(.)='arrow_forward' or contains(., 'arrow_forward')]`);
    }
    //Web version locator
    return this.page.locator(`//a[text()="${headerName}"]`);
    }

  pricingSectionButton(buttonInPricing: any) {
    if (this.isMobile) { 
      //Mobile version locator
      return this.page.locator(`//span[text()="${buttonInPricing}"]`);
    }
    //Web version locator
      return this.page.locator(`//div[text()="${buttonInPricing}"]`);
    }

  //All header items locator (to check them in a loop)
   get headerTitles(){
      return this.page.locator("//a[contains(@class, 'nKZVnd') and @track-type='nav']");
    }
}
