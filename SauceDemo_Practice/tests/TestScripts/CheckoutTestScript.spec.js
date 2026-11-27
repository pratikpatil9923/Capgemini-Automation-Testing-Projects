const { test, expect } = require('@playwright/test');
const { LoginAction } = require('../PageActions/LoginPageActions.spec');
const { ProductsPageActions } = require('../PageActions/ProductsPageActions.spec');
const { CheckoutPageActions } = require('../PageActions/CheckoutPageActions.spec');

test.describe('SauceDemo End-to-End Checkout', () => {

    test('Complete purchase flow from Login to Finish', async ({ page }) => {
        const loginAction = new LoginAction(page);
        const productsAction = new ProductsPageActions(page);
        const checkoutAction = new CheckoutPageActions(page);

        // 1. Launch & Login
        await loginAction.launchBrowser('https://www.saucedemo.com/');
        await loginAction.login('standard_user', 'secret_sauce');


        // 2. Add Backpack to Cart & Click Cart Icon
        await productsAction.addBackpackToCart();
        await productsAction.clickCartIcon();

        // 3. Proceed to Checkout & Fill Information
        await checkoutAction.clickCheckout();
        await checkoutAction.enterInformation('John', 'Doe', '12345');
        await checkoutAction.clickContinue();

        // 4. Finish Order
        await checkoutAction.clickFinish();

        // 5. Verify Order Confirmation Header
        const confirmationText = await checkoutAction.getConfirmationMessage();
        expect(confirmationText).toContain('Thank you for your order!');
    });

});
