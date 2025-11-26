const { I } = inject();

module.exports = {
  addCompanyButton: "//button[contains(., 'ADD COMPANY')]",
  groupNameField: "//label[contains(., 'Group Name')]/following::input[1]",
  groupDescriptionField: "//label[contains(., 'Group Description')]/following::textarea[1]",
  companyNameField: "//label[contains(., 'Company Name')]/following::input[1]",
  websiteField: "//label[contains(., 'Website Link')]/following::input[1]",
  addCompanySubmitButton: "//button[contains(., 'Add Company')]",
  successToast: "//div[contains(@class, 'ant-message-success') or contains(., 'successfully')]",
  companyModal: "//div[contains(@class, 'ant-modal')]//div[contains(., 'Add Company Details')]",
  companyRow: (companyName) => `//div[contains(@class, 'company-card') or contains(@class,'company-row') or contains(@class,'recent-company')]//*[normalize-space(text())='${companyName}']`,

  clickAddCompany() {
    I.waitForElement(this.addCompanyButton, 10);
    I.click(this.addCompanyButton);
    I.waitForElement(this.companyModal, 5);
  },

  fillCompanyDetails(groupName, groupDescription, companyName, website) {
    I.fillField(this.groupNameField, groupName);
    I.fillField(this.groupDescriptionField, groupDescription);
    I.fillField(this.companyNameField, companyName);
    if (website) {
      I.fillField(this.websiteField, website);
    }
  },

  submitCompany() {
    I.click(this.addCompanySubmitButton);
  },

  verifySuccessMessage() {
    I.waitForElement(this.successToast, 10);
  },

  verifyCompanyInList(companyName) {
    I.waitForElement(this.companyRow(companyName), 10);
    I.see(companyName);
  },

  clickCompany(companyName) {
    I.waitForElement(this.companyRow(companyName), 10);
    I.click(this.companyRow(companyName));
  },

  verifyEmptyDashboard() {
    I.see("Welcome");
    I.see("0", "//div[contains(., 'Total')]");
    I.see("0", "//div[contains(., 'Pending')]");
    I.see("0", "//div[contains(., 'Approved')]");
    I.see("0", "//div[contains(., 'Rejected')]");
  }
};

