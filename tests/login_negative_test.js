Scenario('Invalid OTP shows error message', async ({ I, loginPage, otpPage }) => {

  loginPage.goToLoginPage();
  loginPage.login("yourEmail@company.com", "yourPassword");

  await otpPage.waitForOtpPage();

  I.say("Enter WRONG OTP manually, then press ENTER in terminal.");
  pause();

  otpPage.verifyOTP();

  I.see("Invalid Otp");
});
Scenario('Empty OTP shows required validation', async ({ I, loginPage, otpPage }) => {

  loginPage.goToLoginPage();
  loginPage.login("yourEmail@company.com", "yourPassword");

  await otpPage.waitForOtpPage();

  I.say("Do NOT enter OTP, press Verify OTP directly manually.");
  pause();

  otpPage.verifyOTP();

  I.see("OTP is required");   
});
Scenario('Empty email shows validation', ({ I, loginPage }) => {
  loginPage.goToLoginPage();
  loginPage.login("", "pass123");
  I.see("Email is required");
});
Scenario('Empty password shows validation', ({ I, loginPage }) => {
  loginPage.goToLoginPage();
  loginPage.login("test@email.com", "");
  I.see("Password is required");
});
Scenario('Invalid credentials do not go to OTP page', ({ I, loginPage }) => {
  loginPage.goToLoginPage();
  loginPage.login("wrong@email.com", "wrongPassword");
  I.see("Incorrect email or password"); 
});
