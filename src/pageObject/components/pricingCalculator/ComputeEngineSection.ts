import { Page, expect } from "@playwright/test";

export class ComputeEngineSection {
  protected readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  //Advanced toggle
  get advancedSettingsToggle(){
    return this.page.locator ("button[aria-label='Advanced settings']");
  }

  //Advanced options
  get ephemeralPublicIPIncreasing(){
    return this.page.locator('button[aria-label="Increment"]').nth(2);
  }

   get staticlPublicIPIncreasing(){
    return this.page.locator('button[aria-label="Increment"]').nth(3);
  }
 
  //Instances amount increase action - need to be removed (moved to the common elements)
  async addInstances(count: number) {
    const numbersIncrementButton = this.page.locator(
      '.QiFlid [aria-label="Increment"] .wX4xVc-Bz112c-RLmnJb',
    );
    for (let i = 0; i < count; i++) {
      await numbersIncrementButton.click();
    }
  }

  //Time drop dowm (minutes/hours/days)
  async selectTimeValue(timeUnits: 'hours' | 'days' | 'minutes') {
    await this.page.getByRole('combobox', { name: 'Units' }).click()
    await expect(this.page.getByRole('listbox')).toBeVisible();
    const option = this.page.getByRole('option', { name: new RegExp(`^${timeUnits}$`, 'i') });
    await expect(option).toBeVisible();
    await option.click();
  }

  //Frequency drop dowm (per day/per week/per month)
  async selectFrequency (timePeriod: 'per week' | 'per day' | 'per month'){
      await this.page.getByRole('combobox', { name: 'Time period' }).click()
      await expect(this.page.getByRole('listbox')).toBeVisible();
      const option = this.page.getByRole('option', { name: new RegExp(`^${timePeriod}$`, 'i') });
      await expect(option).toBeVisible();
      await option.click();
    }    
}
