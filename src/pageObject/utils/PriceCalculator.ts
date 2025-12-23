import { expect, Page } from "@playwright/test";
import { StringToNumber } from "./StringToNumber";
import { HomePage } from "../pages/HomePage";


export class PriceCalculator {

  protected readonly page: Page;
  stringToNum: StringToNumber;
  homePage: HomePage;
      
  constructor(page: Page) {
    this.page = page;
    this.stringToNum = new StringToNumber();
    this.homePage = new HomePage(this.page);
  }

  //Cost details infor for selected product
  get costDetails() {
   return this.page.locator("span.MyvX5d");
  }

  //previousPrice variable
  private previousPrice?: number;

  //Save initial (default) price and set it as previous for further comparisons
  async saveBasePrice(label = 'Base product price'): Promise<this> {
    const { raw, value } = await this.stringToNum.getPrice(this.costDetails);
    this.previousPrice = value;
    console.log(`${label}: ${raw}`);
    return this;
  }

  async showBasePrice()  {
    const { value } = await this.stringToNum.getPrice(this.costDetails);
    return value;
  }

  //Check price changing via comarison with previous 
  async expectPriceSincePrevious(
    direction: 'priceUp' | 'priceDown',
    label: string,
    epsilon = 0.01
    ): Promise<this> {
    if (this.previousPrice === undefined) {
      throw new Error('Previous price not found — call saveBasePrice() first.');
  }

  const { raw, value: priceNow } = await this.stringToNum.getPrice(this.costDetails);
  const priceBefore = this.previousPrice;

  console.log(`${label}Previous: ${priceBefore.toFixed(2)} | Current: ${priceNow.toFixed(2)} | Raw: ${raw}`);

  if (direction === 'priceUp') {
      expect(priceNow).toBeGreaterThan(priceBefore + epsilon);
  } else if (direction === 'priceDown') {
      expect(priceNow).toBeLessThan(priceBefore - epsilon);
  } 
  
  this.previousPrice = priceNow;
  return this;
  }

  //Check price for single product in the Product section and Cost Details
  async expectFinalEqualsSectionPrice(
    product:'Compute' | 'Storage' | 'Databases',
    label = 'Compare Final price with Product value in Cost Detals section'
  ): Promise<this> {
    if (this.previousPrice === undefined) {
      throw new Error('Final price not found — call saveBasePrice() or run a comparison that sets it first.');
    }

    const { raw, value: sectionPrice } = await this.stringToNum.getPrice(this.homePage.costDetailsSection.productPrice(product));
    console.log(`${label}: Final price =${this.previousPrice.toFixed(2)} | Cost Details Section=${sectionPrice.toFixed(2)} | raw="${raw}"`);

    expect(sectionPrice).toBeCloseTo(this.previousPrice, 2);
    return this;
  }

  //Check price for single product in the Product section and General price in Cost Details
  async expectFinalEqualsGeneralPrice(
  label = 'Compare Final price with General value in Cost Detals section:',
  ): Promise<this> {
    if (this.previousPrice === undefined) {
      throw new Error('Final price not found — call saveBasePrice() or run a comparison that sets it first.');
    }
    const { raw, value: sectionPrice } = await this.stringToNum.getPrice(this.homePage.costDetailsSection.generalEstimatedCost);
    console.log(`${label}: Final price =${this.previousPrice.toFixed(2)} | Cost Details Section=${sectionPrice.toFixed(2)} | raw="${raw}"`);

    expect(sectionPrice).toEqual(this.previousPrice);
    return this;
  }

  //Check sum of prices in Cost Detils section are equal to Final price for all products
  async addPricesInCostDetails(...productNames: string[]): Promise<this> {
      if (productNames.length === 0) {
        throw new Error('You must pass at least one product name');
      }

    let sumOfPrices = 0;

    for (const name of productNames) {
      const priceLocator = this.homePage.costDetailsSection.productPrice(name);
      const { raw, value } = await this.stringToNum.getPrice(priceLocator);
      console.log(`Product "${name}" price: ${raw}`);

        if (isNaN(value)) {
        console.warn(`Product "${name}" doesn't have price ("${raw}")`);
        sumOfPrices += 0;
        } else {
        sumOfPrices += value;
        }
    }

    const { raw: totalRaw, value: totalValue } = await this.stringToNum.getPrice(this.homePage.costDetailsSection.generalEstimatedCost);

    expect(sumOfPrices).toBeCloseTo(totalValue, 1);
    console.log(`After all products adding sum of prices is $ ${sumOfPrices.toFixed(2)}, and  equals to estimated cost ${totalRaw}`);

    return this;
  }
}