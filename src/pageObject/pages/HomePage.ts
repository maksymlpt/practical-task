import { Page } from "@playwright/test";
import { HeaderComponents } from "../components/common/HeaderComponents";
import { FooterComponents } from "../components/common/FooterComponents";
import { CostDetailsSection } from "../components/pricingCalculator/CostDetailsSection";

type Opts = { isMobile?: boolean };

export class HomePage {
  protected readonly page: Page;
  private readonly isMobile: boolean;
  header: HeaderComponents;
  footer: FooterComponents;
  costDetailsSection: CostDetailsSection;
  

  constructor(page: Page, opts: Opts = {}) {
    this.page = page;
    this.isMobile = !!opts.isMobile;
    this.header = new HeaderComponents(this.page, { isMobile: this.isMobile });
    this.footer = new FooterComponents(this.page);
    this.costDetailsSection  = new CostDetailsSection (this.page);
  }

  // Base url opening action
  async open(path: string = "/") {
    await this.page.goto(path);
  }

  // Cookies accepting action
  async acceptCookies() {
    try {
      const cookieButton = this.page
        .locator(".glue-cookie-notification-bar__accept")
        .first();
      if (await cookieButton.isVisible()) {
        await cookieButton.click();
        console.log(`Accept cookie button was found.`);
      } else {
        console.log(`Accept cookie button was not found.`);
      }
    } catch {
      console.log(`Accept cookie button was not found.`);
    }
  }
  // Home page link
  get googleLink() {
    return this.page.locator('a[href="https://cloud.google.com/"]');
  }
}
