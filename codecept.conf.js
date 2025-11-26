const { setHeadlessWhen, setCommonPlugins } = require('@codeceptjs/configure');

setHeadlessWhen(process.env.HEADLESS);
setCommonPlugins();

exports.config = {
  tests: "./tests/*_test.js",
  output: "./outputs",
  helpers: {
    Playwright: {
      browser: "chromium",
      url: "https://dev.fexo.io",
      show: true
    }
  },
  include: {
    I: "./steps_file.js",
    loginPage: "./pages/loginPage.js",
    otpPage: "./pages/otpPage.js",
    dashboardPage: "./pages/dashboardPage.js",
    companyPage: "./pages/companyPage.js",
    documentPage: "./pages/documentPage.js",
    financialStatementPage: "./pages/financialStatementPage.js"
  },
  plugins: {
    retryFailedStep: { enabled: true },

    screenshotOnFail: {
      enabled: true,
      fullPageScreenshots: true,
      uniqueScreenshotNames: true
    },

    htmlReporter: { enabled: true }
  },
  name: "fexo-automation"
}
