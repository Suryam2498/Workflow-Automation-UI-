// test.js
// This file bridges the server's require('./test') call to run ONLY the Playwright test in test.ts using child_process.

const { execSync } = require('child_process');

module.exports = async function() {
  try {
    // Run ONLY test.spec.ts with Playwright in headed mode using Chrome channel
    const output = execSync('npx playwright test test.spec.ts --headed --channel=chrome', { encoding: 'utf-8' });
    return output;
  } catch (err) {
    // Return error output if test fails
    return err.stdout || err.message;
  }
};
