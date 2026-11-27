const { AdminPageStatus } = require("../PageObjects/AdminPageStatusObject.spec");


class AdminStatusAction extends AdminPageStatus {
  async clickadmin() {
    await this.admintab.click();
  }

  async clickuserstatusdropdownarrow() {
    await this.statusscrollarrow.click();
  }

  async clickuserstatusdropdownvalueenable() {
    await this.usersdropdownvalueenabletatus.click();
  }

  async clicksearchbutton() {
    await this.searchbutton.click();
  }

  async getrecordfoundtextaftersearch() {
    return await this.recordfoundtextaftersearch.textContent();
  }
}

module.exports = { AdminStatusAction };