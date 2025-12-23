import { test, expect } from '../../fixtures/baseFixtures';

let productName = "Cloud SQL";

test.describe("Cloud SQL product", () => {

  test.beforeEach(async ({ homePage }) => {
    await homePage.open();
    await homePage.acceptCookies();
  });

 
  test("Add Cloud SQL with SQL server type and enterprise plus instance selected", async ({homePage, calculatorPage}) => {
    await homePage.header.headerLink('Pricing').click();
    await homePage.header.pricingSectionButton('Pricing calculator').click();
    await calculatorPage.checkWelcomeElement();
    await calculatorPage.addProductToEstimate(productName);

    //Initialize default Cloud SQL Price 
    await calculatorPage.priceCalculator.saveBasePrice(`Base ${productName} Price`);
    
    //Select another service type
    await calculatorPage.cloudSQLSection.serviceTypeSelection("SQL Server"); 
    await calculatorPage.waitForCostUpdatedAction();

    //Compare prices for new selection type
    await calculatorPage.priceCalculator.expectPriceSincePrevious('priceUp', 'After selection type changing');
 
    //Select Enterprize cloud storage 
    await calculatorPage.cloudSQLSection.enterpricePlusEditionButton.click();
    await calculatorPage.waitForCostUpdatedAction();

    //Prices comparison and validation
    await calculatorPage.priceCalculator.expectPriceSincePrevious('priceUp', 'After enterprise cloud storage selection');
    });


  test ("Update price after changing number of instances, CPU and amount of memory", async ({homePage, calculatorPage}) => {
    await homePage.header.headerLink('Pricing').click();
    await homePage.header.pricingSectionButton('Pricing calculator').click();
    await calculatorPage.checkWelcomeElement();
    await calculatorPage.addProductToEstimate("Cloud SQL");
      
    await calculatorPage.priceCalculator.saveBasePrice(`Base ${productName} Price`);

    //Increasing instance amount (enter range from-to for avarage instance amount)
    await calculatorPage.commonElements.addInstances(2,5);
    await calculatorPage.waitForCostUpdatedAction();

    await calculatorPage.priceCalculator.expectPriceSincePrevious('priceUp', 'After service type changing');

    //Increase CPU amount
    await calculatorPage.commonElements.numberofCPUFields.fill("6");
    await calculatorPage.waitForCostUpdatedAction();
    await calculatorPage.priceCalculator.expectPriceSincePrevious('priceUp', 'After CPU amount increasing');

    //Increase amount of memory
    await calculatorPage.commonElements.amountOfMemory.fill("10");
    await calculatorPage.waitForCostUpdatedAction();
    await calculatorPage.priceCalculator.expectPriceSincePrevious('priceUp', 'After Memory amount increasing');
  });

  test ("Show error message with more than maximum amount of selected CPUs", async ({homePage, calculatorPage}) =>{
    await homePage.header.headerLink('Pricing').click();
    await homePage.header.pricingSectionButton('Pricing calculator').click();
    await calculatorPage.checkWelcomeElement();
    await calculatorPage.addProductToEstimate("Cloud SQL");
      
    await calculatorPage.priceCalculator.saveBasePrice(`Base ${productName} Price`);

    //Enter > maximum CPU amount
    await calculatorPage.commonElements.numberofCPUFields.fill("98");
    await expect (calculatorPage.cloudSQLSection.validationErrorForMaxCPU).toHaveCount(1);
    console.log("Value needs to be greater than or equal to 1 and less than or equal to 96 - message is displayed");
  });

  test ("Show error message with 0 instances", async ({homePage, calculatorPage}) =>{
    await homePage.header.headerLink('Pricing').click();
    await homePage.header.pricingSectionButton('Pricing calculator').click();
    await calculatorPage.checkWelcomeElement();
    await calculatorPage.addProductToEstimate("Cloud SQL");    

    await calculatorPage.priceCalculator.saveBasePrice(`Base ${productName} Price`);

    //Change instances number to 0
    await calculatorPage.commonElements.numberOfInstances.fill("0");
    await expect (calculatorPage.commonElements.zeroInstancesValidationMessage).toHaveCount(1);
    console.log("Value needs to be greater than 0 and less than or equal to 50,000 - message is displayed");
    });
});



