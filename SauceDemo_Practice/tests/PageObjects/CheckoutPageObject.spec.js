const { BaseClass } = require('../BaseLibrary/BaseClass.spec');

class CheckoutPageObject extends BaseClass {
    constructor(page) {
        super(page);

        this.checkoutButton = page.locator("//button[@id='checkout']");
        this.firstNameInput = page.locator("//input[@id='first-name']");
        this.LastNameInput = page.locator("//input[@id='last-name']");
        this.PostalCodeButton = page.locator("//input[@id='postal-code']");
        this.ContiuneButton = page.locator("//input[@id='continue']");
        this.FinishButton = page.locator("//button[@id='finish']");
        this.completeHeader = page.locator("//h2[@class='complete-header']");
    }
}

module.exports = { CheckoutPageObject };
