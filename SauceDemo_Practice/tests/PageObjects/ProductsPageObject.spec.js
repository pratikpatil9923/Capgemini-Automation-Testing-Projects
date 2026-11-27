
const { BaseClass } = require("../BaseLibrary/BaseClass.spec");

class ProductsPageObject extends BaseClass {
    constructor(page) {
        super(page);
        this.backpackAddToCartButton = page.locator("//button[@id='add-to-cart-sauce-labs-backpack']");
        this.CartIcon = page.locator("//a[@class='shopping_cart_link']");
    }
}


module.exports = { ProductsPageObject };