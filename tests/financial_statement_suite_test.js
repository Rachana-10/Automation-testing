const { promptForOTP, fillOTP } = require('../utils/otpHelper');
const { getUploadFilePath, validateFileExists } = require('../utils/fileHelper');
const path = require('path');

Feature('Financial Statement Automation Suite - Complete Flow');


Scenario('Complete positive flow: Login -> Create Company -> Upload Document -> Verify Data', 
  async ({ I, loginPage, otpPage, dashboardPage, companyPage, documentPage, financialStatementPage }) => {
  
  // Step 1: Login
  I.say('=== STEP 1: LOGIN ===');
  loginPage.goToLoginPage();
  
  const email = process.env.TEST_EMAIL || 'rachana@fexo.io';
  const password = process.env.TEST_PASSWORD || 'Swizz@ch$oco_21';
  loginPage.login(email, password);
  
  // Step 2: OTP Verification (Manual Input)
  I.say('=== STEP 2: OTP VERIFICATION (Manual Input Required) ===');
  await otpPage.waitForOtpPage();
  
  I.say('⏸️  PAUSED: Please enter OTP manually in the browser window.');
  I.say('   After entering OTP, press ENTER in this terminal to continue...');
  
  const otp = await promptForOTP();
  
  if (otp && otp.length >= 4) {
    await fillOTP(I, otp);
    I.say(`✅ OTP filled automatically: ${otp.replace(/\d/g, '*')}`);
  } else {
    I.say('⚠️  OTP not provided or too short. Please enter OTP manually in browser.');
    pause();
  }
  
  otpPage.verifyOTP();
  
  // Step 3: Verify Dashboard
  I.say('=== STEP 3: VERIFY DASHBOARD ===');
  await I.wait(3); // Wait for dashboard to load
  dashboardPage.verifyDashboard("Rachana");
  companyPage.verifyEmptyDashboard();
  
  // Step 4: Create Company
  I.say('=== STEP 4: CREATE COMPANY ===');
  const groupName = process.env.TEST_GROUP_NAME || 'Test';
  const groupDescription = process.env.TEST_GROUP_DESC || 'test';
  const companyName = process.env.TEST_COMPANY_NAME || `test_${Date.now()}`;
  const website = process.env.TEST_COMPANY_WEBSITE || 'https://example.com';
  
  companyPage.clickAddCompany();
  companyPage.fillCompanyDetails(groupName, groupDescription, companyName, website);
  companyPage.submitCompany();
  companyPage.verifySuccessMessage();
  companyPage.verifyCompanyInList(companyName);
  
  // Step 5: Navigate to Company and Upload Document
  I.say('=== STEP 5: UPLOAD FINANCIAL STATEMENT ===');
  companyPage.clickCompany(companyName);
  
  await I.wait(3); // Wait for financial statement page to load
  documentPage.verifyFinancialStatementPage();
  
  documentPage.clickAddDocument();
  documentPage.selectFinancialStatement();
  
  // Get file path from environment or use default
  const filePath = getUploadFilePath();
  
  if (!validateFileExists(filePath)) {
    I.say(`  WARNING: File not found at ${filePath}`);
    I.say('   Please set UPLOAD_FILE_PATH environment variable or place file in project root.');
    I.say('   Example: set UPLOAD_FILE_PATH=C:\\path\\to\\your\\file.pdf');
    I.say('   Pausing for manual file upload...');
    pause();
  } else {
    I.say(` Uploading file: ${filePath}`);
    await documentPage.uploadFile(filePath);
  }
  
  // Step 6: Wait for Processing
  I.say('=== STEP 6: WAIT FOR DOCUMENT PROCESSING ===');
  await documentPage.waitForProcessing();
  const fileName = path.basename(filePath);
  await documentPage.waitForProcessed();
  
  // Step 7: Verify Split View and Data
  I.say('=== STEP 7: VERIFY EXTRACTED DATA ===');
  documentPage.clickDocument(fileName);
  
  await I.wait(3); // Wait for split view to load
  financialStatementPage.verifySplitView();
  
  // Verify key data points
  financialStatementPage.verifyDataPoint('Tangible Assets', '5,445.03');
  financialStatementPage.verifyDataPoint('Total Assets', '1,83,017.22');
  
  // Step 8: Test Unit Conversion
  I.say('=== STEP 8: TEST UNIT CONVERSION ===');
  const units = ['Thousands', 'Ones', 'Lacs', 'Millions', 'Crores', 'Billions', 'Trillions'];
  
  for (const unit of units) {
    I.say(`   Testing unit conversion: ${unit}`);
    financialStatementPage.selectUnit(unit);
    financialStatementPage.verifyUnitConversion(unit);
    await I.wait(1);
  }
  
  I.say('COMPLETE POSITIVE FLOW TEST PASSED');
});

//Negative Test Cases

Scenario('Negative: Invalid login credentials', ({ I, loginPage }) => {
  I.say('=== NEGATIVE TEST: Invalid Login Credentials ===');
  loginPage.goToLoginPage();
  loginPage.login('invalid@email.com', 'wrongpassword');
  I.see('Incorrect email or password');
  I.say('Negative test passed: Invalid credentials rejected');
});

Scenario('Negative: Empty email field', ({ I, loginPage }) => {
  I.say('=== NEGATIVE TEST: Empty Email ===');
  loginPage.goToLoginPage();
  loginPage.login('', 'password123');
  I.see('Email is required');
  I.say('Negative test passed: Empty email validation works');
});

Scenario('Negative: Empty password field', ({ I, loginPage }) => {
  I.say('=== NEGATIVE TEST: Empty Password ===');
  loginPage.goToLoginPage();
  loginPage.login('test@email.com', '');
  I.see('Password is required');
  I.say('Negative test passed: Empty password validation works');
});

Scenario('Negative: Invalid OTP after valid login', 
  async ({ I, loginPage, otpPage }) => {
  I.say('=== NEGATIVE TEST: Invalid OTP ===');
  
  loginPage.goToLoginPage();
  const email = process.env.TEST_EMAIL || 'rachana@fexo.io';
  const password = process.env.TEST_PASSWORD || 'Swizz@ch$oco_21';
  loginPage.login(email, password);
  
  await otpPage.waitForOtpPage();
  
  I.say('Please enter an INVALID OTP (e.g., 000000) in the browser.');
  I.say('After entering, press ENTER in terminal to continue...');
  
  const invalidOtp = await promptForOTP();
  if (invalidOtp && invalidOtp.length >= 4) {
    await fillOTP(I, invalidOtp);
  } else {
    pause();
  }
  
  otpPage.verifyOTP();
  I.waitForText('Invalid OTP', 5);
  I.see('Invalid OTP');
  I.say('Negative test passed: Invalid OTP rejected');
});

Scenario('Negative: Empty OTP fields', 
  async ({ I, loginPage, otpPage }) => {
  I.say('=== NEGATIVE TEST: Empty OTP ===');
  
  loginPage.goToLoginPage();
  const email = process.env.TEST_EMAIL || 'rachana@fexo.io';
  const password = process.env.TEST_PASSWORD || 'Swizz@ch$oco_21';
  loginPage.login(email, password);
  
  await otpPage.waitForOtpPage();
  
  I.say('Do NOT enter OTP. Click Verify OTP directly.');
  I.say('Press ENTER in terminal to continue...');
  pause();
  
  otpPage.verifyOTP();
  I.waitForText('required', 5);
  I.see('required');
  I.say('Negative test passed: Empty OTP validation works');
});

Scenario('Negative: Create company with empty fields', 
  async ({ I, loginPage, otpPage, dashboardPage, companyPage }) => {
  I.say('=== NEGATIVE TEST: Empty Company Fields ===');
  
  // Login first
  loginPage.goToLoginPage();
  const email = process.env.TEST_EMAIL || 'rachana@fexo.io';
  const password = process.env.TEST_PASSWORD || 'Swizz@ch$oco_21';
  loginPage.login(email, password);
  
  await otpPage.waitForOtpPage();
  const otp = await promptForOTP();
  if (otp && otp.length >= 4) {
    await fillOTP(I, otp);
  } else {
    pause();
  }
  otpPage.verifyOTP();
  await I.wait(3);
  
  // Try to create company with empty fields
  companyPage.clickAddCompany();
  companyPage.submitCompany(); // Submit without filling
  
  I.waitForText('required', 5);
  I.see('required');
  I.say('Negative test passed: Empty company fields validation works');
});

