const BaseClass = require('../BaseLibrary/BaseClass.spec.js');

class AdminPageStatus extends BaseClass {
  constructor(page) {
    super(page);
    this.admintab = this.page.locator("//span[text()='Admin']//parent::a");
    this.statusscrollarrow=this.page.locator("//label[text()='Status']//parent::div//following-sibling::div//i[contains(@class,'arrow')]");
    this.usersdropdownvalueenabletatus=this.page.locator("//span[text()='Enabled']");
    this.searchbutton = this.page.locator("//button[contains(normalize-space(),'Search') and @type='submit']");
    this.recordfoundtextaftersearch = this.page.locator("//div[contains(@class,'orangehrm-horizontal-padding')]//span[contains(@class,'oxd-text')]");

  }
}

module.exports = { AdminPageStatus };