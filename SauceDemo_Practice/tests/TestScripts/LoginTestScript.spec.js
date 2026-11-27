const { test, expect } = require('@playwright/test');
const { LoginAction } = require('../PageActions/LoginPageActions.spec.js');

test.describe('SauceDemo Login Tests', () => {

    test('User should login successfully with valid credentials', async ({ page }) => {
        const loginAction = new LoginAction(page);

        await loginAction.launchBrowser('https://www.saucedemo.com/');
        await loginAction.login('standard_user', 'secret_sauce');

    });

    test('User should see error message with invalid credentials', async ({ page }) => {
        const loginAction = new LoginAction(page);

        await loginAction.launchBrowser('https://www.saucedemo.com/');
        await loginAction.login('locked_out_user', 'secret_sauce');

        const errorText = await loginAction.getErrorMessage();
        expect(errorText).toContain('Epic sadface: Sorry, this user has been locked out.');
    });

});
