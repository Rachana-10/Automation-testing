const path = require('path');
const fs = require('fs');

/**
 * Gets the file path for upload
 * Supports environment variable or default file
 * @param {string} defaultFileName - Default file name if env var not set
 * @returns {string} Full path to the file
 */
function getUploadFilePath(defaultFileName = 'Akshay Seeds.pdf') {
  // Check for environment variable first
  const envFile = process.env.UPLOAD_FILE_PATH;
  if (envFile && fs.existsSync(envFile)) {
    return path.resolve(envFile);
  }

  // Check if default file exists in current directory
  const defaultPath = path.resolve(defaultFileName);
  if (fs.existsSync(defaultPath)) {
    return defaultPath;
  }

  // Check in a 'test-files' directory
  const testFilesPath = path.resolve('test-files', defaultFileName);
  if (fs.existsSync(testFilesPath)) {
    return testFilesPath;
  }

  // Return the path anyway - let the test handle the error
  return defaultPath;
}

/**
 * Validates if file exists
 * @param {string} filePath - Path to validate
 * @returns {boolean} True if file exists
 */
function validateFileExists(filePath) {
  return fs.existsSync(filePath);
}

module.exports = {
  getUploadFilePath,
  validateFileExists
};

