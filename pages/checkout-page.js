const BaseUrl = require('./base-page');

class CheckoutPage extends BaseUrl {
  constructor(page) {
    super(page);
    this.selectors = {
      firstNameField: '#first-name',
      lastNameField: '#last-name',
      zipCodeField: '#postal-code',
      continueButton: '#continue',
      finishButton: '#finish',
      itemTotal: '.summary_subtotal_label',
      tax: '.summary_tax_label',
      total: '.summary_total_label',
      successMessage: '.complete-header',
      errorMessage: '[data-test="error"]'
    };
  }

  async fillShippingInfo({ firstName, lastName, zipCode }) {
    await this.page.fill(this.selectors.firstNameField, firstName);
    await this.page.fill(this.selectors.lastNameField, lastName);
    await this.page.fill(this.selectors.zipCodeField, zipCode);
  }

  async continueToOverview() {
    await this.page.click(this.selectors.continueButton);
  }

  async completePurchase() {
    await this.page.click(this.selectors.finishButton);
  }

  async getSuccessMessage() {
    await this.waitForElement(this.selectors.successMessage);
    return await this.page.textContent(this.selectors.successMessage);
  }

  async getOrderTotals() {
      const extractPrice = async (selector) => {
      const text = await this.page.textContent(selector);
      const match = text.match(/\$\d+\.\d{2}/);
      return match ? match[0] : null;
    };
  
    return {
      subtotal: await extractPrice('.summary_subtotal_label'),
      tax: await extractPrice('.summary_tax_label'),
      total: await extractPrice('.summary_total_label')
    };
  }
}

module.exports = CheckoutPage;