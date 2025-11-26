const { I } = inject();

module.exports = {

  otpInputs: "//input[@type='tel']",
  verifyOTPButton: "//button[contains(., 'Verify OTP')]",
  otpHeader: "//h2[contains(text(),'Enter OTP')]",

  async waitForOtpPage() {
    I.waitForElement(this.otpHeader, 10);   
    I.see("Enter OTP");
  },

  async manualOtpEntry() {
    I.say("Please enter OTP manually in the browser.");
    pause();
  },

  verifyOTP() {
    I.click(this.verifyOTPButton);
  }
};
