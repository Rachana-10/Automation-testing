# Financial Statement Automation Guide

## Overview
This automation suite tests the complete flow of the Fexo Financial Document Automation platform, from login through financial statement analysis.

## Test Flow Coverage

### Phase 1: Authentication
- **Login**: Validates user credentials
- **OTP Verification**: Manual OTP entry with automatic filling support

### Phase 2: Dashboard & Company Creation
- **Dashboard Verification**: Checks empty dashboard state
- **Company Creation**: Creates new company with group and company details

### Phase 3: Document Upload
- **Financial Statement Upload**: Uploads PDF documents
- **Processing Status**: Monitors document processing status

### Phase 4: Data Verification
- **Split-Screen View**: Verifies PDF and extracted data side-by-side
- **Data Accuracy**: Validates key financial metrics
- **Unit Conversion**: Tests currency unit conversion (Thousands, Ones, Lacs, Millions, Crores, Billions)

## Test Scenarios

### Positive Test Cases
1. **Complete Positive Flow**: End-to-end test from login to data verification
   - Valid login credentials
   - Manual OTP entry
   - Company creation
   - Document upload
   - Data extraction verification
   - Unit conversion testing

### Negative Test Cases
1. **Invalid Login Credentials**: Tests rejection of wrong credentials
2. **Empty Email Field**: Validates required field validation
3. **Empty Password Field**: Validates required field validation
4. **Invalid OTP**: Tests OTP validation
5. **Empty OTP Fields**: Tests OTP required validation
6. **Empty Company Fields**: Tests company form validation

## Configuration

### Environment Variables

You can customize test behavior using environment variables:

```bash
# Login credentials (optional - defaults provided)
set TEST_EMAIL=your-email@fexo.io
set TEST_PASSWORD=your-password

# Company details (optional)
set TEST_GROUP_NAME=TestGroup
set TEST_GROUP_DESC=Test Description
set TEST_COMPANY_NAME=TestCompany

# File upload path (optional)
set UPLOAD_FILE_PATH=C:\path\to\your\financial-statement.pdf
```

### File Upload Options

The test suite supports multiple ways to specify the file for upload:

1. **Environment Variable** (Recommended):
   ```bash
   set UPLOAD_FILE_PATH=C:\Users\YourName\Documents\financial-statement.pdf
   ```

2. **Default File Name**: Place your PDF file in the project root with name `Akshay Seeds.pdf`

3. **Test Files Directory**: Create a `test-files` folder and place your PDF there

4. **Manual Upload**: If file is not found, the test will pause for manual file selection

## Page Objects

The test suite uses Page Object Model pattern for maintainability:

- `loginPage.js`: Login page interactions
- `otpPage.js`: OTP verification page
- `dashboardPage.js`: Dashboard page
- `companyPage.js`: Company creation and management
- `documentPage.js`: Document upload functionality
- `financialStatementPage.js`: Financial statement analysis page

## Utilities

- `utils/otpHelper.js`: Handles OTP input prompting and filling
- `utils/fileHelper.js`: Manages file path resolution for uploads

## Outputs

All test failures are automatically captured:
- **Screenshots**: Saved to `outputs/` folder with descriptive names
- **HTML Report**: Generated in `outputs/` folder after test run
- **Console Logs**: Detailed step-by-step execution logs

## Best Practices

1. **OTP Handling**: The test will prompt you to enter OTP manually. This ensures security and flexibility.

2. **File Management**: Always use absolute paths or environment variables for file uploads to avoid path issues.

3. **Test Data**: Use environment variables for sensitive data like credentials.

4. **Screenshots**: Review failure screenshots in `outputs/` folder to debug issues.

5. **Selectors**: If UI changes, update selectors in page objects, not in test files.

## Troubleshooting

### OTP Not Working
- Ensure you enter the OTP in the browser window when prompted
- Check that OTP input fields are visible
- Verify OTP format (usually 6 digits)

### File Upload Fails
- Verify file path is correct
- Check file permissions
- Ensure file is a valid PDF
- Use absolute paths for better reliability

### Selectors Not Found
- UI may have changed - update selectors in page objects
- Check browser console for errors
- Verify you're on the correct page

### Test Timeout
- Increase wait times in page objects if needed
- Check network connectivity
- Verify application is accessible at configured URL

