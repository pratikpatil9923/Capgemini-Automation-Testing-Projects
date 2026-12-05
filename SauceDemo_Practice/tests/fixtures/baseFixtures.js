const base = require('@playwright/test');
const { LoginAction } = require('../PageActions/LoginPageActions.spec');
const { ProductsPageActions } = require('../PageActions/ProductsPageActions.spec');
const { CheckoutPageActions } = require('../PageActions/CheckoutPageActions.spec');

exports.test = base.test.extend({
    loginAction: async ({ page }, use) => {
        await use(new LoginAction(page));
    },

    productsAction: async ({ page }, use) => {
        await use(new ProductsPageActions(page));
    },

    checkoutAction: async ({ page }, use) => {
        await use(new CheckoutPageActions(page));
    },
});

exports.expect = base.expect;