import { test, expect } from '../../fixtures/baseFixtures';

const productName = "Cloud Storage";

test.describe("Cloud Storage product", () => {
  
  test.beforeEach(async ({ homePage }) => {
    await homePage.open();
    await homePage.acceptCookies();
  });
 
  test("Add multi-regional Cloud Storage instance to the calculator", async ({homePage, calculatorPage}) => {
    await homePage.header.headerLink('Pricing').click();
    await homePage.header.pricingSectionButton('Pricing calculator').click();
    await calculatorPage.checkWelcomeElement();
    //Select Product from the list
    await calculatorPage.addProductToEstimate(productName);
    
    //Initialize Cloud Storage default price
    await calculatorPage.priceCalculator.saveBasePrice(`Base ${productName} Price`);

    await calculatorPage.cloudStorageSection.selectLocationType("multiregion");
    await calculatorPage.waitForCostUpdatedAction();
    //Compare prices after instances amount changing
    await calculatorPage.priceCalculator.expectPriceSincePrevious('priceUp', 'After multirigion option selection');
  });

  test("Open Choosing Google Cloud page from footer", async ({homePage, calculatorPage, choosingGoogleCoudPage }) => {
    await homePage.header.headerLink('Pricing').click();
    await homePage.header.pricingSectionButton('Pricing calculator').click();
    await calculatorPage.checkWelcomeElement();
    //Open "Choosing Google Cloud" page from footer link
    await homePage.footer.choosingGoogleCloud.click();
    await expect(choosingGoogleCoudPage.welcomeText).toHaveCount(1);
    console.log(
      "Choosing Google Cloud page is opened from the Calculator page footer ",
    );
  }); 
});


