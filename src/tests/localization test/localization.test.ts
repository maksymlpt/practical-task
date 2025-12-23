import { test } from '../../fixtures/baseFixtures';
import { getLang } from "../../pageObject/utils/localizationLanguages/languageProvider";
import { validateTitles } from "../../pageObject/utils/validators/LanguageValidator";

test.describe("Localization checks (Approach A: loop nth)", () => {
    
    test.beforeEach(async ({ homePage }) => {
      await homePage.open();
      await homePage.acceptCookies();
    });
  
    test(`Select Spanish language`, async ({ homePage }) => {
      const language = getLang("es");
      // Select language
      await homePage.footer.selectLanguage(language.languageCode);

      // Validate header
      await validateTitles(homePage.header.headerTitles, language.header.titles);
      console.log(`Header titles are changed to ${language.languageName}`);
      // Validate footer
      await validateTitles(homePage.footer.footerTitles, language.footer.titles);
      console.log(`Footer titles are changed to ${language.languageName} language`);
    });

    test(`Select Chinese language`, async ({ homePage }) => {
      const language = getLang("zh-CN");
     // Select language
      await homePage.footer.selectLanguage(language.languageCode);
          
      // Validate header
      await validateTitles(homePage.header.headerTitles, language.header.titles);
      console.log(`Header titles are changed to ${language.languageName}`);
      // Validate footer
      await validateTitles(homePage.footer.footerTitles, language.footer.titles);
      console.log(`Footer titles are changed to ${language.languageName}`);
    });

    test(`Check English lanuage is selected by default`, async ({ homePage }) => {
      const language = getLang("en");
          // Switch language
      await homePage.footer.selectLanguage(language.languageCode);
          
      // Validate header
      await validateTitles(homePage.header.headerTitles, language.header.titles);
      console.log(`Header titles are changed to ${language.languageName}`);
      // Validate footer
      await validateTitles(homePage.footer.footerTitles, language.footer.titles);
      console.log(`Footer titles are changed to ${language.languageName}`);
    });
    
    test(`Select English language from spanish`, async ({ homePage }) => {
      let language = getLang("es");
      // Select language
      await homePage.footer.selectLanguage(language.languageCode);
                
      // Validate header
      console.log(`Verify header titles with selected ${language.languageName} `);
      await validateTitles(homePage.header.headerTitles, language.header.titles);

      //Select english language
      language = getLang("en");
      await homePage.footer.selectLanguage(language.languageCode);

      // Validate header
      await validateTitles(homePage.header.headerTitles, language.header.titles);     
    });
});