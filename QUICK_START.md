# ⚡ Quick Start Guide

## 🎯 Run Tests in 3 Steps

### Step 1: Install
```bash
npm install
```

### Step 2: Run
```bash
npm run test:suite
```

### Step 3: Enter OTP
When prompted, enter OTP from your email/SMS in the terminal.

---

## 📋 Common Commands

| Command | Description |
|---------|-------------|
| `npm run test:suite` | Run complete test suite |
| `npm run test:positive` | Run only positive tests |
| `npm run test:negative` | Run only negative tests |
| `npm run test:headless` | Run without browser window |
| `npm run test:debug` | Run with debug output |

---

## 🔧 Setup File Upload (Optional)

```bash
# Windows PowerShell
$env:UPLOAD_FILE_PATH="C:\path\to\your\file.pdf"

# Windows CMD
set UPLOAD_FILE_PATH=C:\path\to\your\file.pdf

# Then run tests
npm run test:suite
```

---

## 📁 Where to Find Results

- **Screenshots**: `outputs/` folder (on failure)
- **HTML Report**: `outputs/report.html`
- **Console**: Terminal output

---

## ❓ Need Help?

- **Detailed Instructions**: See [RUN_INSTRUCTIONS.md](./RUN_INSTRUCTIONS.md)
- **Test Cases**: See [TEST_CASES.md](./TEST_CASES.md)
- **Full Documentation**: See [AUTOMATION_GUIDE.md](./AUTOMATION_GUIDE.md)

---

**That's it! Happy Testing! 🚀**

