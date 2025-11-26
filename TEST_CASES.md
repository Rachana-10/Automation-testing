# Test Cases Documentation

## Overview
This document lists all test cases covered in the Financial Statement Automation Suite.

## Positive Test Cases

### 1. Complete Positive Flow
**Scenario**: `Complete positive flow: Login -> Create Company -> Upload Document -> Verify Data`

**Steps**:
1. Navigate to login page
2. Enter valid credentials
3. Enter OTP manually (prompted in terminal)
4. Verify dashboard loads
5. Create new company with group and company details
6. Navigate to company financial statement page
7. Upload financial statement PDF
8. Wait for document processing
9. Verify split-view with PDF and extracted data
10. Verify key data points (Tangible Assets, Total Assets)
11. Test unit conversion (Thousands, Ones, Lacs, Millions, Crores, Billions)

**Expected Result**: All steps complete successfully, data is accurately extracted and displayed.

**Test Data**:
- Email: From `TEST_EMAIL` env var or default
- Password: From `TEST_PASSWORD` env var or default
- Group Name: From `TEST_GROUP_NAME` env var or "Test"
- Company Name: From `TEST_COMPANY_NAME` env var or auto-generated
- File: From `UPLOAD_FILE_PATH` env var or default location

---

## Negative Test Cases

### 1. Invalid Login Credentials
**Scenario**: `Negative: Invalid login credentials`

**Steps**:
1. Navigate to login page
2. Enter invalid email and password
3. Click login

**Expected Result**: Error message "Incorrect email or password" displayed

**Test Data**:
- Email: `invalid@email.com`
- Password: `wrongpassword`

---

### 2. Empty Email Field
**Scenario**: `Negative: Empty email field`

**Steps**:
1. Navigate to login page
2. Leave email field empty
3. Enter password
4. Click login

**Expected Result**: Validation error "Email is required" displayed

**Test Data**:
- Email: (empty)
- Password: `password123`

---

### 3. Empty Password Field
**Scenario**: `Negative: Empty password field`

**Steps**:
1. Navigate to login page
2. Enter email
3. Leave password field empty
4. Click login

**Expected Result**: Validation error "Password is required" displayed

**Test Data**:
- Email: `test@email.com`
- Password: (empty)

---

### 4. Invalid OTP
**Scenario**: `Negative: Invalid OTP after valid login`

**Steps**:
1. Navigate to login page
2. Enter valid credentials
3. Wait for OTP page
4. Enter invalid OTP (e.g., 000000)
5. Click Verify OTP

**Expected Result**: Error message "Invalid OTP" displayed

**Test Data**:
- Email: From `TEST_EMAIL` env var or default
- Password: From `TEST_PASSWORD` env var or default
- OTP: Invalid OTP (user enters manually)

---

### 5. Empty OTP Fields
**Scenario**: `Negative: Empty OTP fields`

**Steps**:
1. Navigate to login page
2. Enter valid credentials
3. Wait for OTP page
4. Do not enter OTP
5. Click Verify OTP directly

**Expected Result**: Validation error "required" or "OTP is required" displayed

**Test Data**:
- Email: From `TEST_EMAIL` env var or default
- Password: From `TEST_PASSWORD` env var or default
- OTP: (empty)

---

### 6. Empty Company Fields
**Scenario**: `Negative: Create company with empty fields`

**Steps**:
1. Login successfully (with OTP)
2. Navigate to dashboard
3. Click "ADD COMPANY"
4. Leave all fields empty
5. Click "Add Company"

**Expected Result**: Validation error "required" displayed for empty fields

**Test Data**:
- Group Name: (empty)
- Group Description: (empty)
- Company Name: (empty)

---

## Test Execution Matrix

| Test Case | Type | Priority | Execution Time | Manual Steps Required |
|-----------|------|----------|----------------|----------------------|
| Complete Positive Flow | Positive | High | ~5-10 min | OTP entry |
| Invalid Login | Negative | High | ~30 sec | None |
| Empty Email | Negative | Medium | ~20 sec | None |
| Empty Password | Negative | Medium | ~20 sec | None |
| Invalid OTP | Negative | High | ~1 min | OTP entry |
| Empty OTP | Negative | Medium | ~1 min | None (skip OTP) |
| Empty Company Fields | Negative | Medium | ~2 min | OTP entry |

## Test Data Requirements

### Required Test Data
- Valid login credentials (email + password)
- Access to email/SMS for OTP
- Financial statement PDF file (for positive flow)

### Optional Test Data (via Environment Variables)
- `TEST_EMAIL`: Custom email for testing
- `TEST_PASSWORD`: Custom password for testing
- `TEST_GROUP_NAME`: Custom group name
- `TEST_GROUP_DESC`: Custom group description
- `TEST_COMPANY_NAME`: Custom company name
- `UPLOAD_FILE_PATH`: Path to PDF file for upload

## Manual Intervention Points

1. **OTP Entry**: 
   - Test pauses and prompts user to enter OTP
   - User enters OTP in browser window
   - User types OTP in terminal when prompted
   - Test continues automatically

2. **File Upload** (if file not found):
   - Test pauses if file path is invalid
   - User can manually select file in browser
   - Test continues after file selection

## Success Criteria

### Positive Tests
- ✅ All steps complete without errors
- ✅ Data is accurately extracted
- ✅ UI elements are visible and functional
- ✅ Unit conversion works correctly

### Negative Tests
- ✅ Appropriate error messages are displayed
- ✅ User is prevented from proceeding with invalid data
- ✅ Validation messages are clear and helpful

## Maintenance Notes

- Update selectors in page objects if UI changes
- Adjust wait times if application is slow
- Update expected values if test data changes
- Review and update error message text if application messages change

