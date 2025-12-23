import { Page, expect } from "@playwright/test";

export class FooterComponents {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  //"WHY GOOGLE" SECTION
  // Choosing Google Cloud button
  get choosingGoogleCloud() {
    return this.page.locator('//a[text()="Choosing Google Cloud"]');
  }
  // Trust and security button
  get trustAndSecurity() {
    return this.page.locator('//a[text()="Trust and security"]"]');
  }

  get languageDropdown(){
    return this.page.locator("//div[contains(@class, 'O1htCb-H9tDt VzmZQb') and @jsname='mNEYde']");
  }

  async selectLanguage(languageCode: string) {

    // read current selection text from the button/dropdown trigger
    const current = await this.languageDropdown.innerText();

    // if already selected, skip
    if (current.includes(languageCode)) {
      console.log(`Language with code "${languageCode}" already selected — skipping`);
      return;
    }

    // otherwise open dropdown
    await this.languageDropdown.click();

    const option = this.page.locator(
      `//li[@role='option' and @data-value='${languageCode}']`
    ).filter({ has: this.page.locator(':visible') });

    // Make sure locator exists and is clickable
    await expect(option).toHaveCount(1);

    // Click it
    await option.click();
  }


  /* selectLanguage (language:any){
      this.languageDropdown.click();
      //li[@role='option'][.//span[contains(normalize-space(.), "Español (Latinoamérica)")]]
      //li[@role='option'][.//span[contains(normalize-space(.), Español (Latinoamérica))]]
      language = this.page.locator(`//li[@role='option'][.//span[contains(normalize-space(.), "${language}")]]`);
      expect (language).toHaveCount(1);
      language.click();
    } */

     get footerTitles(){
    return this.page.locator("//h3[@class='TCvUSe']");
  }

   



}
