# Fexo Automation Testing Suite

Complete end-to-end automation testing for Fexo Financial Document Automation platform using CodeceptJS and Playwright.

## 📋 Table of Contents

- [Quick Start](#quick-start)
- [Test Coverage](#test-coverage)
- [Documentation](#documentation)
- [Project Structure](#project-structure)

## 🚀 Quick Start

### Installation
```bash
npm install
```

### Run Tests
```bash
# Run complete test suite (positive + negative)
npm run test:suite

# Run only positive tests
npm run test:positive

# Run only negative tests
npm run test:negative
```

### First Time Setup
1. Install dependencies: `npm install`
2. (Optional) Set environment variables for credentials and file path
3. Run: `npm run test:suite`
4. Enter OTP when prompted in terminal

## 📚 Documentation

- **[RUN_INSTRUCTIONS.md](./RUN_INSTRUCTIONS.md)** - Beginner-friendly step-by-step guide
- **[AUTOMATION_GUIDE.md](./AUTOMATION_GUIDE.md)** - Detailed automation documentation

## 🧪 Test Coverage

### Positive Test Cases
- ✅ Complete end-to-end flow (Login → Company → Upload → Verify)
- ✅ OTP verification with manual input
- ✅ Company creation
- ✅ Document upload and processing
- ✅ Data extraction verification
- ✅ Unit conversion testing

### Negative Test Cases
- ❌ Invalid login credentials
- ❌ Empty email/password fields
- ❌ Invalid OTP
- ❌ Empty OTP fields
- ❌ Empty company form fields

## 📁 Project Structure

```
fexo-automation/
├── tests/                          # Test scenarios
│   ├── financial_statement_suite_test.js  # Main test suite
│   ├── login_positive_test.js
│   └── login_negative_test.js
├── pages/                          # Page Object Model
│   ├── loginPage.js
│   ├── otpPage.js
│   ├── dashboardPage.js
│   ├── companyPage.js
│   ├── documentPage.js
│   └── financialStatementPage.js
├── utils/                          # Helper utilities
│   ├── otpHelper.js
│   └── fileHelper.js
├── outputs/                        # Test outputs
│   ├── *.failed.png               # Failure screenshots
│   └── report.html                # HTML report
├── codecept.conf.js                # CodeceptJS configuration
└── package.json                    # Dependencies & scripts
```

## 🔧 Configuration

### Environment Variables
```bash
# Credentials
set TEST_EMAIL=your-email@fexo.io
set TEST_PASSWORD=your-password

# Company Details
set TEST_GROUP_NAME=TestGroup
set TEST_GROUP_DESC=Description
set TEST_COMPANY_NAME=TestCompany

# File Upload
set UPLOAD_FILE_PATH=C:\path\to\file.pdf
```

## 📝 Key Features

- **Manual OTP Input**: Secure OTP handling with terminal prompt
- **Flexible File Upload**: Multiple ways to specify upload file
- **Comprehensive Coverage**: Both positive and negative test cases
- **Automatic Screenshots**: Failure screenshots saved automatically
- **HTML Reports**: Detailed test reports generated
- **Page Object Model**: Maintainable and reusable code structure

## 🎯 Test Flow

1. **Authentication**: Login with credentials → OTP verification
2. **Dashboard**: Verify empty dashboard state
3. **Company Creation**: Create new company with details
4. **Document Upload**: Upload financial statement PDF
5. **Data Verification**: Verify extracted data in split-view
6. **Unit Conversion**: Test currency unit conversions

## 📖 For More Details

See [RUN_INSTRUCTIONS.md](./RUN_INSTRUCTIONS.md) for detailed beginner-friendly instructions.

---

**Happy Testing! 🎉**

