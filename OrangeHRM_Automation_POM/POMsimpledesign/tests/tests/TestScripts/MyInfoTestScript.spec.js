const { test, expect } = require('@playwright/test');
const { LoginAction } = require('../PageActions/LoginPageActions.spec.js');
const { MyInfoAction } = require('../PageActions/MyInfoPageActions.spec.js');

test.describe('My Info Page Test Scenarios', () => {
    test('to verify add name details', async ({ page }) => {
        const loginAction = new LoginAction(page);
        const myInfoAction = new MyInfoAction(page);

        await loginAction.launchBrowser('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
        await loginAction.login('admin', 'admin123');

        await myInfoAction.clickMyinfo();
        await myInfoAction.enterFname('manda');
        await myInfoAction.entermname('akhil');
        await myInfoAction.enterlname('user');
        await myInfoAction.Saveinfo();

        const toast = await myInfoAction.checkSaved();
        expect(toast).toContain('Success');
    });
});