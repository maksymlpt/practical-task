import { test as base } from '@playwright/test';
import { HomePage } from '../pageObject/pages/HomePage';
import { CalculatorPage } from '../pageObject/pages/CalculatorPage';
import { ChoosingGoogleCoudPage } from '../pageObject/pages/ChoosingGoogleCloudPage';
import { CsvValidator } from '../pageObject/utils/validators/CsvValidator';
import { CostDetailsSection } from "../pageObject/components/pricingCalculator/CostDetailsSection";

type Fixtures = {
  homePage: HomePage;
  calculatorPage: CalculatorPage;
  choosingGoogleCoudPage: ChoosingGoogleCoudPage;
  csvValidator : CsvValidator;
  costDetailsSection: CostDetailsSection;
};

export const test = base.extend<Fixtures>({
  homePage: async ({ page }, use, testInfo) => {
    const isMobile = /iphone|ipad|mobile/i.test(testInfo.project.name);   
    await use(new HomePage(page, { isMobile }));                  
  },

 
  calculatorPage: async ({ page }, use, testInfo) => {
    const isMobile = /iphone|ipad|mobile/i.test(testInfo.project.name); 
    await use(new CalculatorPage(page, { isMobile }));
  },
  choosingGoogleCoudPage: async ({ page }, use) => {
    await use(new ChoosingGoogleCoudPage(page));
  },
  csvValidator: async ({ page }, use) => {
    await use(new CsvValidator(page));
  },
  costDetailsSection: async ({ page }, use) => {
    await use(new CostDetailsSection(page));
  },
});

export const expect = test.expect;
