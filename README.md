# atm-js-intermediate — E2E Tests (TypeScript + Playwright)

# Playwright Test Automation Framework

This project is an automated testing framework built with [Playwright](https://playwright.dev/) using TypeScript.

## Tech Stack

- **Node:** 18.20.3
- **TypeScript:** 5.4.x
- **WebdriverIO:** 7.33.x (Mocha 10.x)
- **Reporters:** @wdio/allure-reporter
- **Services:** @wdio/chromedriver-service
- **Browsers:** Chrome

## Prerequisites

- Windows
- Google Chrome (120+ recommended)

## Suggested keys:

- BASE_URL=https://cloud.google.com
- HEADLESS=false

### Install Dependencies

In Terminal User:

npm install

### Run Tests (all web tests)

npx playwright test
npm test

### Run Tests in Headed Mode (UI)
npx playwright test --headed

### Run Tests in UI Mode
npx playwright test --ui

### Update snapshots for visual tests
npx playwright test tests/visual --update-snapshots 

### Run only visual tests
npx playwright test tests/visual 

### Run tests on iphone only
npm run test:iphone

### Run tests on iPad only
npm run test:ipad

### Run mobile tests
npm run test:mobile

## Structure

├─ allure-results/
├─ node_modules/
├─ src/
│ ├─ pageObject/
│ │ ├─ utils/
│ │ │ ├─ randomNum.ts
│ │ │ └─ stringToNumberTransformation.ts
│ │ ├─ basePage.ts
│ │ └─ calculatorPage.ts
│ └─ tests/
│ └─ smoke/
│ └─ cloudCalculator.tests.ts
├─ .gitignore
├─ .nvmrc
├─ package-lock.json
├─ package.json
├─ README.md
├─ tsconfig.json
└─ wdio.conf.js

To contribute:

    Fork the repository
    Create a new branch (git checkout -b feature)
    Make your changes
    Commit your changes (git commit -am 'Add feature')
    Push to the branch (git push origin feature)
    Create a new Pull Request
