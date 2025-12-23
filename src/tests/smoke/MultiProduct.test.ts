import { test, expect } from '../../fixtures/baseFixtures';

test.describe("Cloud SQL product", () => {

  test.beforeEach(async ({ homePage }) => {
    await homePage.open();
    await homePage.acceptCookies();
  });

  test("Add two basic products", async ({homePage, calculatorPage }) => {
      await homePage.header.headerLink('Pricing').click();
      await homePage.header.pricingSectionButton('Pricing calculator').click();
      await calculatorPage.checkWelcomeElement();
      //Select Product from the list
      await calculatorPage.addProductToEstimate("Compute Engine");

      //Select the second Product from the list
      await calculatorPage.addProductToEstimate("Cloud Storage");

      //Add prices and compare them with General Price
      await calculatorPage.priceCalculator.addPricesInCostDetails('Compute','Storage')
    });  

    test("Display common price when one product doesn't have it", async ({homePage, calculatorPage}) => {
      await homePage.header.headerLink('Pricing').click();
      await homePage.header.pricingSectionButton('Pricing calculator').click();
      await calculatorPage.checkWelcomeElement();
      //Select Product from the list
      await calculatorPage.addProductToEstimate("Cloud Storage");
      
      //Select the second Product from the list
      await calculatorPage.addProductToEstimate("Cloud SQL");

      //Change instances number to 0
      await calculatorPage.commonElements.numberOfInstances.fill("0");
      await expect (calculatorPage.commonElements.zeroInstancesValidationMessage).toHaveCount(1);
      await expect(calculatorPage.costUpdatedStatus).not.toBeVisible();

      //Add prices and compare them with General Price
      await calculatorPage.priceCalculator.addPricesInCostDetails('Storage','Databases')
    });
});