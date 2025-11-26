Feature('Positive Login Flow');

Scenario('Valid login + valid OTP', async ({ I, loginPage, otpPage, dashboardPage }) => {

  loginPage.goToLoginPage();

  loginPage.login("rachana@fexo.io", "Swizz@ch$oco_21");

  await otpPage.waitForOtpPage();


  await otpPage.manualOtpEntry();

  otpPage.verifyOTP();

  dashboardPage.verifyDashboard("Rachana");   
});
