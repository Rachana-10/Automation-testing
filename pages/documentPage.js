const { I } = inject();
const path = require('path');

module.exports = {
  addDocumentButton: "//button[contains(., 'ADD DOCUMENT')]",
  financialStatementOption: "//div[contains(@class,'ant-dropdown')]//div[contains(.,'Financial Statement')] | //button[contains(.,'Financial Statement')]",
  fileInput: "//input[@type='file']",
  uploadButton: "//button[contains(., 'Upload')]",
  processingStatus: "//*[contains(., 'Processing')]",
  processedStatus: "//*[contains(., 'Processed')]",
  documentName: (fileName) => `//*[contains(normalize-space(),'${fileName}')]`,
  financialStatementPage: "//h1[contains(., 'Financial Statement Analysis')]",

  clickAddDocument() {
    I.waitForElement(this.addDocumentButton, 10);
    I.click(this.addDocumentButton);
  },

  selectFinancialStatement() {
    I.waitForElement(this.financialStatementOption, 5);
    I.click(this.financialStatementOption);
  },

  async uploadFile(filePath) {
    const fullPath = path.resolve(filePath);
    I.attachFile(this.fileInput, fullPath);
    I.wait(2); // Wait for file to be selected
    I.click(this.uploadButton);
  },

  async waitForProcessing() {
    I.waitForElement(this.processingStatus, 30);
  },

  async waitForProcessed() {
    I.waitForElement(this.processedStatus, 120); // allow processing time
  },

  clickDocument(fileName) {
    I.waitForElement(this.documentName(fileName), 10);
    I.click(this.documentName(fileName));
  },

  verifyFinancialStatementPage() {
    I.waitForElement(this.financialStatementPage, 10);
  }
};

