const { test, expect } = require('../fixtures/baseFixtures');
const loginData = require('../Test-Data/loginData.json');

test.describe('SauceDemo Data-Driven Login Tests', () => {

    test.beforeEach(async ({ loginAction }) => {
        await loginAction.launchBrowser('/');
    });

    for (const data of loginData) {
        test(`Login test: ${data.caseName}`, async ({ page, loginAction }) => {
            await loginAction.login(data.username, data.password);

            if (data.expectedError) {
                await expect(loginAction.errorMessage).toContainText(data.expectedError);
            } else {
                await expect(page).toHaveURL('/inventory.html');
            }
        });
    }

});