import { Page, expect } from "@playwright/test";

import { ProductSelection } from "../components/pricingCalculator/ProductSelection";
import { CloudStorageSection } from "../components/pricingCalculator/CloudStorageSection";
import { ComputeEngineSection } from "../components/pricingCalculator/ComputeEngineSection";
import { CloudSQLSection } from "../components/pricingCalculator/CloudSQLSection";
import { CostDetailsSection } from "../components/pricingCalculator/CostDetailsSection";
import { CommonElements } from "../components/pricingCalculator/CommonElements";
import { PriceCalculator } from "../utils/PriceCalculator";


export class CalculatorPage {
  
  protected readonly page: Page;
  productSelection: ProductSelection;
  cloudStorageSection: CloudStorageSection;
  computeEngineSection: ComputeEngineSection;
  cloudSQLSection: CloudSQLSection;
  costDetailsSection: CostDetailsSection;
  priceCalculator: PriceCalculator;
  commonElements: CommonElements;


  constructor(page: Page) {
    this.page = page;
    this.cloudStorageSection = new CloudStorageSection(this.page);
    this.productSelection = new ProductSelection(this.page);
    this.computeEngineSection = new ComputeEngineSection(this.page);
    this.cloudSQLSection = new CloudSQLSection(this.page);
    this.costDetailsSection = new CostDetailsSection (this.page);
    this.priceCalculator = new PriceCalculator(this.page);
    this.commonElements = new CommonElements (this.page);
    
  }

  //Welcome text on the Estimation page
  get welcomeElement() {
    return this.page.locator('//h2[text()="Get started with your estimate"]');
  }

  async checkWelcomeElement(): Promise<void> {
  await expect(this.welcomeElement).toHaveCount(1);
  }

  //Title on the for each selected Product
  productTitle(productTitle : any) {
    return this.page.locator(`//h1[text()="${productTitle}"]`);
  }

  //Price in the header (dynamic value)
  get costDetails() {
    return this.page.locator("span.MyvX5d");
  }
  //Text under the price about updating status
  get costUpdatedStatus(){
    return this.page.locator("div.Z7Qi9d.HY0Uh");
  }
  get costUpdatedToast() {
  return this.page.getByText('Service cost updated', { exact: true }).first();
}

// Cost updationg process
  async waitForCostUpdatedAction() {
    const toast = this.costUpdatedToast;
    await expect(toast).toBeVisible({ timeout: 3000 }).catch(() => { /* might be very fast; ok */ });
    await expect(toast).toBeHidden({ timeout: 10000 }); 
  }

  //"Add to estimate" button
  get addEstimateButton() {
    return this.page.locator(
      '(//button[.//span[normalize-space(.)="Add to estimate"]])[1]',
    );
  }

  async addProductToEstimate (product: string){
    await this.addEstimateButton.click();
    await expect(this.productSelection.productPopUpTitle).toHaveCount(1);
    await this.productSelection.productNameSelection(product).click();
    await expect(this.productTitle(product)).toHaveCount(1);
    await expect(this.costDetails).not.toHaveText("--");
    await expect(this.productTitle(product)).toHaveCount(1);
    console.log(`${product} product is added`);
  }
}