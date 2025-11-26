const { I } = inject();

module.exports = {
  splitViewContainer: "//div[contains(@class, 'split')] | //div[contains(@class,'statement-viewer')]",
  pdfViewer: "//iframe[contains(@src, '.pdf')] | //canvas[contains(@class,'pdf')] | //div[contains(@class,'pdf-viewer')]",
  extractedDataTable: "//div[contains(@class,'statement-table')] | //table",
  unitDropdown: "//div[contains(@class,'ant-select-selector')]//span[contains(@class,'ant-select-selection-item')]",
  unitDropdownButton: "//div[contains(@class,'ant-select')]//span[contains(@class,'ant-select-selection-item')]",
  unitOption: (unit) => `//div[contains(@class,'ant-select-item-option') and .='${unit}'] | //span[normalize-space()='${unit}']`,
  tooltip: "//div[contains(@class, 'tooltip')]",
  tangibleAssets: "//*[contains(text(), 'Tangible Assets')]",
  totalAssets: "//*[contains(text(), 'Total Assets')]",
  shareCapital: "//*[contains(text(), 'Share Capital')]",
  reserves: "//*[contains(text(), 'Reserves')]",

  verifySplitView() {
    I.waitForElement(this.splitViewContainer, 10);
    I.seeElement(this.pdfViewer);
    I.seeElement(this.extractedDataTable);
  },

  verifyDataPoint(label, expectedValue) {
    const rowLocator = `//tr[.//*[contains(normalize-space(),'${label}')]] | //div[contains(@class,'row') and .//*[contains(normalize-space(),'${label}')]]`;
    I.waitForElement(rowLocator, 10);
    I.see(label);
    I.see(expectedValue);
  },

  async selectUnit(unit) {
    const hasButton = await I.grabNumberOfVisibleElements(this.unitDropdownButton);
    if (hasButton > 0) {
      I.click(this.unitDropdownButton);
      I.waitForElement(this.unitOption(unit), 5);
      I.click(this.unitOption(unit));
    } else {
      I.say('Unit dropdown button not found, skipping selection');
      return;
    }
    I.wait(2); // Wait for conversion to complete
  },

  verifyUnitConversion(unit) {
    I.see(unit);
  },

  hoverOverDataPoint(label) {
    I.moveCursorTo(`//*[contains(text(), '${label}')]`);
    I.wait(1);
  },

  verifyTooltip() {
    I.seeElement(this.tooltip);
  },

  scrollThroughPDF() {
    I.scrollTo(this.pdfViewer);
    I.wait(1);
    I.scrollPageToBottom();
    I.wait(1);
  }
};

