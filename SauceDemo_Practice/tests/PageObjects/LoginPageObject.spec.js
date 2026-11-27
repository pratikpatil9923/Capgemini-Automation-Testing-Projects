const { BaseClass } = require('../BaseLibrary/BaseClass.spec.js');

class LoginPage extends BaseClass {
    constructor(page) {
        super(page);
        this.usernameInput = page.locator("//input[@id='user-name']");
        this.passwordInput = page.locator("//input[@id='password']");
        this.loginButton = page.locator("//input[@id='login-button']");
        this.errorMessage = page.locator("//h3[@data-test='error']");
    }
}

module.exports = { LoginPage };
