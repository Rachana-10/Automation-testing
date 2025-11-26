const readline = require('readline');

/**
 * Prompts user to enter OTP manually in terminal
 * @returns {Promise<string>} The OTP entered by user
 */
function promptForOTP() {
  return new Promise((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    rl.question('\nPlease enter the OTP from your email/SMS and press ENTER: ', (otp) => {
      rl.close();
      resolve(otp.trim());
    });
  });
}

/**
 * Fills OTP fields automatically with the provided OTP
 * @param {object} I - CodeceptJS actor
 * @param {string} otp - The OTP to fill
 */
async function fillOTP(I, otp) {
  const otpInputs = "//input[@type='tel']";
  const inputs = await I.grabNumberOfVisibleElements(otpInputs);
  
  if (inputs === 0) {
    I.say('OTP input fields not found. Please enter OTP manually.');
    return;
  }

  I.say(`Filling OTP into ${inputs} input field(s)...`);

  // Fill each digit - try different selector approaches
  for (let i = 0; i < otp.length && i < inputs; i++) {
    try {
      // Try using nth-child or index-based selector
      const selector = `(${otpInputs})[${i + 1}]`;
      await I.fillField(selector, otp[i]);
      await I.wait(0.3); // Small delay between inputs
    } catch (e) {
      I.say(`⚠️  Could not fill OTP field ${i + 1}. Please enter manually.`);
    }
  }
  
  I.say('OTP fields filled');
}

module.exports = {
  promptForOTP,
  fillOTP
};

