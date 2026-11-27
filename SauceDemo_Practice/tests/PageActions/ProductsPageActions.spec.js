const { ProductsPageObject } = require('../PageObjects/ProductsPageObject.spec');

class ProductsPageActions extends ProductsPageObject {

    async addBackpackToCart() {
        await this.backpackAddToCartButton.click();
    }

    async clickCartIcon() {
        await this.CartIcon.click();
    }

}

module.exports = { ProductsPageActions };
