const { test, expect } = require('../fixtures/baseFixtures');

test.describe('SauceDemo End-to-End Checkout', () => {

    test('Complete purchase flow from Login to Finish', async ({ loginAction, productsAction, checkoutAction }) => {
        // 1. Launch & Login
        await loginAction.launchBrowser('/');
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
        await expect(checkoutAction.completeHeader).toHaveText('Thank you for your order!');
    });

});