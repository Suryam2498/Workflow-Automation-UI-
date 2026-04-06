# JustAutomation

A Node.js project for browser automation and workflow testing using Playwright and Express.

## Features
- Automated browser workflows using Playwright (TypeScript/JavaScript)
- Modular page object support (see `pages/LoginPage.js`)
- REST API server to trigger automation workflows
- Example UI served at `/` (see `index.html`)
- Example Playwright test scripts for login and Jitsi meeting automation

## Project Structure

```
├── index.html                # Web UI (optional)
├── package.json              # Project metadata and dependencies
├── server.js                 # Express server with workflow endpoints
├── test.js                   # Node bridge to run Playwright tests
├── test1.js                  # Example Playwright script (headless)
├── test.spec.ts              # Main Playwright test (TypeScript)
├── test.ts                   # Duplicate/variant Playwright test (TypeScript)
├── login.spec.js.bak         # Example Playwright login test (JS)
├── pages/
│   └── LoginPage.js          # Page Object for login
└── test-results/             # (Optional) Playwright test output
```

## Getting Started

### Prerequisites
- Node.js (v16+ recommended)
- npm

### Install dependencies
```bash
npm install
```


## Running Frontend and Backend

### 1. Start the Backend (Express Server)
```bash
npm start
```
- The backend server will start (default: port 3000).
- API endpoints and static files (including the frontend) are served from this server.

### 2. Access the Frontend
- Open your browser and go to: [http://localhost:3000](http://localhost:3000)
- The UI in `index.html` will be displayed.

> **Note:** This project serves both frontend and backend from the same Express server. There is no separate frontend build or dev server required.

---

### Run Playwright tests manually
```bash
npx playwright test test.spec.ts --headed --channel=chrome
```

### Example API Endpoints
- `POST /run-test1` — Runs the example Playwright script in `test1.js`
- `POST /run-login` — (If implemented) Runs the login workflow
- `POST /run-jitsi` — (If implemented) Runs the Jitsi workflow

## Playwright Usage
- Main test: `test.spec.ts` (TypeScript)
- Page Object: `pages/LoginPage.js`
- Example login test: `login.spec.js.bak`

## Customization
- Add new workflows as new endpoints in `server.js`
- Add new Playwright scripts in the root or `pages/`

## License
ISC
