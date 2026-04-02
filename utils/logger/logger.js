// utils/logger/logger.js
const fs = require('fs');
const path = require('path');

const logDir = 'logs';
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}

// Single file, overwritten each run
const logFile = path.join(logDir, 'test-run.log');

// Clear the log at the start of each run
fs.writeFileSync(logFile, `=== Test Run: ${new Date().toISOString()} ===\n`);

function logStep(message) {
  const log = `🔹 [STEP] ${new Date().toISOString()} - ${message}`;
  console.log(log);
  try {
    fs.appendFileSync(logFile, log + '\n');
  } catch (err) {
    console.error('Logging failed:', err.message);
  }
}

function logError(message) {
  const log = `❌ [ERROR] ${new Date().toISOString()} - ${message}`;
  console.error(log);
  try {
    fs.appendFileSync(logFile, log + '\n');
  } catch (err) {
    console.error('Logging failed:', err.message);
  }
}

module.exports = { logStep, logError };