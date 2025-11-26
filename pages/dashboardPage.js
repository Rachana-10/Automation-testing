const { I } = inject();

module.exports = {
  dashboardHeader: "//h1[contains(., 'Credit Assessment')]",

  verifyDashboard(username) {
    I.waitForElement(this.dashboardHeader, 10);
    I.see(username);
  }
};
