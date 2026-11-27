# Capgemini Automation Testing Projects

A centralized repository for test automation frameworks and practice projects developed using Playwright, JavaScript, and Page Object Model (POM) design patterns.

---

## 📁 Projects in this Repository

### 1. [SauceDemo_Practice](./SauceDemo_Practice)
* **Application**: [SauceDemo](https://www.saucedemo.com/)
* **Tool**: Playwright with JavaScript
* **Architecture**: 3-Tier Page Object Model (POM) with Inheritance:
  * `BaseLibrary`: Base browser utilities (`BaseClass.spec.js`)
  * `PageObjects`: Element locators using XPath (`LoginPageObject`, `ProductsPageObject`, `CheckoutPageObject`)
  * `PageActions`: Business logic action methods (`LoginPageActions`, `ProductsPageActions`, `CheckoutPageActions`)
  * `TestScripts`: E2E test scenarios (`LoginTestScript.spec.js`, `CheckoutTestScript.spec.js`)
* **Coverage**: End-to-end user journey: Login -> Product Catalog -> Cart -> Checkout Information -> Overview -> Order Completion.

---

## 🚀 How to Run Tests

```bash
cd SauceDemo_Practice
npm install
npx playwright test
```
