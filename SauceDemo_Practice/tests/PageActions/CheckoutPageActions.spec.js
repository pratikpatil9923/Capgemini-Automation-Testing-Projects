const { CheckoutPageObject } = require('../PageObjects/CheckoutPageObject.spec');

class CheckoutPageActions extends CheckoutPageObject {

    // 1. Click Checkout button on Cart page
    async clickCheckout() {
        await this.checkoutButton.click();
    }

    // 2. Enter Information on Step 1
    async enterInformation(firstName, lastName, postalCode) {
        await this.firstNameInput.fill(firstName);
        await this.LastNameInput.fill(lastName);
        await this.PostalCodeButton.fill(postalCode);
    }

    // 3. Click Continue
    async clickContinue() {
        await this.ContiuneButton.click();
    }

    // 4. Click Finish on Overview page
    async clickFinish() {
        await this.FinishButton.click();
    }

    // 5. Read confirmation message
    async getConfirmationMessage() {
        return await this.completeHeader.textContent();
    }
}

module.exports = { CheckoutPageActions };
