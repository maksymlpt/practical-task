import { test, expect } from '../../fixtures/baseFixtures';

test.describe('Google Cloud Pricing Calculator — visual tests', () => {
  test.use({
    viewport: { width: 1280, height: 900 },
    colorScheme: 'light',
    locale: 'en-US',
    timezoneId: 'UTC',
  });

  test.beforeEach(async ({ homePage }) => {
      await homePage.open();
      await homePage.acceptCookies();
    });

  // Whole page test
  test('Calculator landing page matches screenshot', async ({ page }) => {

    // Mask for dynamic regions (timestamps or changing live elements)
    const maskTargets = [
      page.locator('[data-tooltip-id*="timestamp"], [aria-live]') // changing live regions
    ];

    await expect(page).toHaveScreenshot('calculator-landing.png', {
      fullPage: true,
      maxDiffPixelRatio: 0.002, 
      mask: maskTargets,
    });
  });

  // Single element test
  test('Welcome headline matches screenshot', async ({ homePage, calculatorPage }) => {
    await homePage.header.headerLink('Pricing').click();
    await homePage.header.pricingSectionButton('Pricing calculator').click();
    await calculatorPage.checkWelcomeElement();

    await expect(calculatorPage.welcomeElement).toHaveScreenshot('welcome-h2.png');
  });

  // Page element test
  test('Cost Details sections matches screenshot', async ({ homePage, calculatorPage, costDetailsSection }) => {
  await homePage.header.headerLink('Pricing').click();
    await homePage.header.pricingSectionButton('Pricing calculator').click();
    await calculatorPage.checkWelcomeElement();
    await costDetailsSection.checkCostDetailsSection();
   
    await expect(costDetailsSection.costDetilsSectionElement).toHaveScreenshot('estimator-panel.png');
    });
});
