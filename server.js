
const path = require('path');
const express = require('express');
const app = express();

// Test workflow (for /run-test)
app.post('/run-test', async (req, res) => {
  try {
    const runTest = require('./test');
    const result = await runTest();
    res.json({ status: "success", result });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
});

app.use(express.json());

// Test1 workflow
app.post('/run-test1', async (req, res) => {
  try {
    const runTest1 = require('./test1');
    const result = await runTest1();
    res.json({ status: "success", result });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
});

// Serve index.html at root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Jitsi workflow
app.post('/run-jitsi', async (req, res) => {
  try {
    const runJitsi = require('./jitsi');
    const result = await runJitsi();
    res.json({ status: "success", result });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
});

// Login workflow
app.post('/run-login', async (req, res) => {
  try {
    const runLogin = require('./login');
    const result = await runLogin();
    res.json({ status: "success", result });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
});

// Group Call workflow
app.post('/run-groupcall', async (req, res) => {
  try {
    const runGroupCall = require('./groupcall');
    const result = await runGroupCall();
    res.json({ status: "success", result });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
});

app.listen(3001, () => {
  console.log('🚀 Server running on http://localhost:3001');
});