import { test, expect } from '../../fixtures/baseFixtures';
import fs from "fs";

test.use({ acceptDownloads: true });

const productName = "Compute Engine";

test.describe("Compute Engine product", () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.open();
    await homePage.acceptCookies();
  });

  test("Add Compute Engine instance to Calculator displays @mobile", async ({ homePage, calculatorPage }, testInfo) => {
    const isMobile = /iphone|ipad/i.test(testInfo.project.name);

    if (isMobile) {                                                
    await homePage.header.menuButtonMobile().click(); 
  }
    await homePage.header.headerLink('Pricing').click(); 
    await homePage.header.pricingSectionButton('Pricing calculator').click();
    await calculatorPage.checkWelcomeElement();
    //Select Product from the list
    await calculatorPage.addProductToEstimate(productName);
  });

   test("Add multiple Compute Engine instances @mobile", async ({ homePage, calculatorPage }, testInfo) => {
    const isMobile = /iphone|ipad/i.test(testInfo.project.name);

    if (isMobile) {                                                
    await homePage.header.menuButtonMobile().click(); 
  }
    await homePage.header.headerLink('Pricing').click();
    await homePage.header.pricingSectionButton('Pricing calculator').click();
    await calculatorPage.checkWelcomeElement();

    await calculatorPage.addProductToEstimate(productName);

    //Initialize default Compute Engine price
    await calculatorPage.priceCalculator.saveBasePrice(`Base ${productName} Price`);
    
    //Set range for instance amount (from-to) for random selection
    await calculatorPage.commonElements.addInstances(2,5);
    await calculatorPage.waitForCostUpdatedAction();

    //Compare prices after instances amount changing
    await calculatorPage.priceCalculator.expectPriceSincePrevious('priceUp', 'After instances amount changing');
    });

  test ("Change Compute Engine instance frequency @mobile", async ({ homePage, calculatorPage }, testInfo) => {
    const isMobile = /iphone|ipad/i.test(testInfo.project.name);

    if (isMobile) {                                                
    await homePage.header.menuButtonMobile().click(); 
  }
    await homePage.header.headerLink('Pricing').click();
    await homePage.header.pricingSectionButton('Pricing calculator').click();
    await calculatorPage.checkWelcomeElement();
    
    await calculatorPage.addProductToEstimate(productName);
    
    //Initialize default Compute Engine price
    await calculatorPage.priceCalculator.saveBasePrice(`Base ${productName} Price`);

    //Change unit value and check price 
    await calculatorPage.computeEngineSection.selectTimeValue("days");
    await calculatorPage.waitForCostUpdatedAction();
    await calculatorPage.priceCalculator.expectPriceSincePrevious('priceUp', 'After unit value changing');

    //Change frequency value and check price 
    await calculatorPage.computeEngineSection.selectFrequency("per week");
    await calculatorPage.waitForCostUpdatedAction();
    await calculatorPage.priceCalculator.expectPriceSincePrevious('priceUp', 'After frequency value changing');
    
    //Check Prices in the Cost Details section
    await calculatorPage.priceCalculator.expectFinalEqualsSectionPrice ("Compute");

    //Check General price
    await calculatorPage.priceCalculator.expectFinalEqualsGeneralPrice ();
  })


  test ("Open advanced settings and make changes in opened quantity @mobile", async ({ homePage, calculatorPage }, testInfo) => {
    const isMobile = /iphone|ipad/i.test(testInfo.project.name);

    if (isMobile) {                                                
    await homePage.header.menuButtonMobile().click(); 
  }
    await homePage.header.headerLink('Pricing').click();
    await homePage.header.pricingSectionButton('Pricing calculator').click();
    await calculatorPage.checkWelcomeElement();
    await calculatorPage.addProductToEstimate("Compute Engine");

     //Initialize default Compute Engine price
    await calculatorPage.priceCalculator.saveBasePrice(`Base ${productName} Price`);

    //Select Advanced option and increase values
    await calculatorPage.computeEngineSection.advancedSettingsToggle.click();
    await calculatorPage.computeEngineSection.ephemeralPublicIPIncreasing.click();
    await calculatorPage.computeEngineSection.staticlPublicIPIncreasing.click();
    await calculatorPage.waitForCostUpdatedAction();

    await calculatorPage.priceCalculator.expectPriceSincePrevious('priceUp', 'After advanced optoin adding');
    })

    test ("Show error with odd CPU's amount@mobile", async ({ homePage, calculatorPage }, testInfo) => {
    const isMobile = /iphone|ipad/i.test(testInfo.project.name);

    if (isMobile) {                                                
    await homePage.header.menuButtonMobile().click(); 
  }
     await homePage.header.headerLink('Pricing').click();
     await homePage.header.pricingSectionButton('Pricing calculator').click();
     await calculatorPage.checkWelcomeElement();
     await calculatorPage.addProductToEstimate("Compute Engine");

     //Add invalid value to the CPU amount field
     await calculatorPage.commonElements.numberofCPUFields.fill("3");
     await expect (calculatorPage.commonElements.validationErrorForCPU).toHaveCount(1);
     console.log("Error message 'Value needs to be a multiple of 1' is displayed");
      })
     

    test ("Download CSV", async ({homePage, calculatorPage, csvValidator}) =>{
      await homePage.header.headerLink('Pricing').click();
      await homePage.header.pricingSectionButton('Pricing calculator').click();
      await calculatorPage.checkWelcomeElement();
      await calculatorPage.addProductToEstimate("Compute Engine");
      
      //Initialize default Compute Engine price
      await calculatorPage.priceCalculator.saveBasePrice(`Base ${productName} Price`);

      //Check Download button is enable
      await expect(homePage.costDetailsSection.downloadCSVbutton).toBeEnabled();
      
      //Download CSV file
      const filePath = await homePage.costDetailsSection.downloadCsv();

      //Check structure, content and parsed results
      await csvValidator.generalChecksForCSV(filePath);
  
      //Validate service name
      expect(await csvValidator.compareFieldValue(filePath, "service_display_name", "Instances (Compute Engine)")).toBeTruthy();
      
      //Validate exepcted price with price in CSV
      await csvValidator.compareCsvTotalWithUi(filePath);

      //Delete file
      await fs.promises.unlink(filePath);
  });
});


