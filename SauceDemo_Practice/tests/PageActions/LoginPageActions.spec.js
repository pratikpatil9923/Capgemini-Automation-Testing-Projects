const { LoginPage } = require('../PageObjects/LoginPageObject.spec.js');

class LoginAction extends LoginPage {
    constructor(page) {
        super(page);
    }

    async launchBrowser(url) {
        await this.launchbrowserandgotourl(url);
    }

    async login(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async closeBrowser() {
        await this.closebrowser();
    }

    async getErrorMessage() {
        return await this.errorMessage.textContent();
    }
}

module.exports = { LoginAction };
