# 🚀 Beginner-Friendly Run Instructions

## Prerequisites

Before running the tests, make sure you have:

1. **Node.js installed** (version 14 or higher)
   - Check: `node --version`
   - Download: https://nodejs.org/

2. **Dependencies installed**
   ```bash
   npm install
   ```

## Quick Start

### 1. Run All Tests (Complete Suite)
```bash
npm test
```
This runs all positive and negative test cases.

### 2. Run Only the Financial Statement Suite
```bash
npm run test:suite
```
This runs the complete end-to-end test suite.

### 3. Run Only Positive Tests
```bash
npm run test:positive
```
Runs only the complete positive flow test.

### 4. Run Only Negative Tests
```bash
npm run test:negative
```
Runs all negative test cases (validation tests).

## Step-by-Step First Run

### Step 1: Install Dependencies
Open PowerShell or Command Prompt in the project folder and run:
```bash
npm install
```

### Step 2: Prepare Test File (Optional)
If you want to test file upload automatically:
- Place your PDF file in the project root, OR
- Set environment variable:
  ```bash
  set UPLOAD_FILE_PATH=C:\path\to\your\file.pdf
  ```

### Step 3: Run the Test Suite
```bash
npm run test:suite
```

### Step 4: Enter OTP When Prompted
When the test reaches the OTP page:
1. Check your email/SMS for the OTP code
2. Enter the OTP in the browser window
3. Type the OTP in the terminal when prompted
4. Press ENTER to continue

### Step 5: View Results
- **Console**: See test results in the terminal
- **Screenshots**: Check `outputs/` folder for failure screenshots
- **HTML Report**: Open `outputs/report.html` in browser

## Advanced Options

### Run Tests in Headless Mode (No Browser Window)
```bash
npm run test:headless
```

### Run with Debug Output
```bash
npm run test:debug
```

### Run with Verbose Output
```bash
npm run test:verbose
```

## Customizing Test Data

### Option 1: Environment Variables (Recommended)
```bash
# Set credentials
set TEST_EMAIL=your-email@fexo.io
set TEST_PASSWORD=your-password

# Set company details
set TEST_GROUP_NAME=MyGroup
set TEST_GROUP_DESC=My Description
set TEST_COMPANY_NAME=MyCompany

# Set file path
set UPLOAD_FILE_PATH=C:\path\to\file.pdf

# Then run tests
npm test
```

### Option 2: Edit Test File Directly
Edit `tests/financial_statement_suite_test.js` and change the default values:
```javascript
const email = 'your-email@fexo.io';
const password = 'your-password';
```

## Understanding Test Output

### Success Output
```
✅ COMPLETE POSITIVE FLOW TEST PASSED
```

### Failure Output
- Test stops at failure point
- Screenshot saved to `outputs/` folder
- Error message displayed in console

### OTP Prompt
```
🔐 Please enter the OTP from your email/SMS and press ENTER:
```
Type your OTP here and press ENTER.

## Common Issues & Solutions

### Issue: "Cannot find module"
**Solution**: Run `npm install` again

### Issue: "OTP input not working"
**Solution**: 
- Make sure browser window is visible
- Enter OTP manually in browser if auto-fill fails
- Press ENTER in terminal after entering OTP

### Issue: "File not found"
**Solution**:
- Set `UPLOAD_FILE_PATH` environment variable
- Or place file in project root
- Or manually select file when test pauses

### Issue: "Element not found"
**Solution**:
- UI may have changed - check selectors in page objects
- Ensure application is accessible
- Check browser console for errors

### Issue: "Test timeout"
**Solution**:
- Check internet connection
- Verify application URL is correct
- Increase wait times if needed

## File Structure

```
fexo-automation/
├── tests/                          # Test files
│   ├── financial_statement_suite_test.js  # Main test suite
│   ├── login_positive_test.js      # Login positive tests
│   └── login_negative_test.js      # Login negative tests
├── pages/                          # Page objects
│   ├── loginPage.js
│   ├── otpPage.js
│   ├── dashboardPage.js
│   ├── companyPage.js
│   ├── documentPage.js
│   └── financialStatementPage.js
├── utils/                          # Helper utilities
│   ├── otpHelper.js
│   └── fileHelper.js
├── outputs/                        # Test outputs (screenshots, reports)
├── codecept.conf.js                # Configuration
└── package.json                    # Dependencies
```

## Tips for Beginners

1. **Start Simple**: Run `npm run test:positive` first to see the complete flow
2. **Watch the Browser**: Keep browser window visible to see what's happening
3. **Read Console Output**: The test prints what it's doing at each step
4. **Check Screenshots**: If test fails, check `outputs/` folder for screenshots
5. **One Test at a Time**: Run individual scenarios to debug issues
6. **Update Selectors**: If UI changes, update selectors in page objects (not test files)

## Getting Help

1. Check `AUTOMATION_GUIDE.md` for detailed documentation
2. Review error messages in console
3. Check screenshots in `outputs/` folder
4. Verify all prerequisites are installed

## Example Run Session

```bash
# 1. Install dependencies (first time only)
npm install

# 2. Set file path (optional)
set UPLOAD_FILE_PATH=C:\Users\YourName\Documents\statement.pdf

# 3. Run test suite
npm run test:suite

# 4. When OTP prompt appears:
#    - Check email for OTP
#    - Enter OTP in browser
#    - Type OTP in terminal: 123456
#    - Press ENTER

# 5. Test completes and shows results
```

---

**Happy Testing! 🎉**

