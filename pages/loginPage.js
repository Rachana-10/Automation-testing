const { I } = inject();

module.exports = {

  emailField: "//input[@placeholder='samples@example.com']",
  passwordField: "//input[@placeholder='admin123']",
  loginButton: "//button[contains(., 'Log in')]",

  goToLoginPage() {
    I.amOnPage('/auth/login');
  },

  login(email, password) {
    I.fillField(this.emailField, email);
    I.fillField(this.passwordField, password);
    I.click(this.loginButton);
  }
};
