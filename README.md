# 🛍️ FashionHub QA Automation Framework

This repository contains the automated End-to-End (E2E) test suite for the FashionHub Demo Application. It was designed with scalability and maintainability in mind..

## 🏗️ Architecture & Best Practices

* **Framework:** Playwright with TypeScript. Chosen for its native cross-browser support, auto-waiting mechanisms, and static typing (Compile-time error catching).
* **Design Pattern:** Page Object Model (POM). UI locators and interactions are strictly separated from test logic (`src/pages/`), improving code reusability and minimizing maintenance overhead.
* **Environment Management:** A custom `ConfigManager` handles the environments (Local, Staging, Production). It prioritizes CLI variables and falls back to a `.env` file, adhering to the Single Responsibility Principle (SRP).
* **Test Design:** Tests are written following BDD principles (Given/When/Then) using Playwright's `test.step()`. This improves traceability and aligns the technical implementation with business requirements.
* **Resilient Locators:** Implemented user-facing locators (e.g., `getByRole`) instead of brittle CSS/XPath selectors to prevent flaky tests.

## ⚙️ Prerequisites

* [Node.js](https://nodejs.org/) (v16 or higher)
* [Docker](https://www.docker.com/) (For local execution)

## 🚀 Installation & Setup

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   cd fashionhub-qa-automation
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Install Playwright Browsers:
   ```bash
   npx playwright install
   ```
4. Create a `.env` file in the root directory (Fallback configuration):
   ```env
   DEFAULT_ENV=production
   ```

## 🐳 Running the SUT Locally (System Under Test)

To ensure an isolated environment, you can run the application locally using the provided Docker container.

```bash
# Start the application in detached mode (accessible at http://localhost:4000)
docker-compose up -d
```

## 🧪 Test Execution

The framework dynamically resolves the Base URL. You can pass the environment via the command line.

**1. Run on Local Environment (Docker):**
```bash
# Windows (PowerShell)
$env:TEST_ENV="local"; npx playwright test

# Linux/macOS
TEST_ENV=local npx playwright test
```

**2. Run on Production Environment:**
```bash
# Windows (PowerShell)
$env:TEST_ENV="production"; npx playwright test
```

**3. Run with UI Mode (For debugging):**
Append `--ui` to any command. Example:
```bash
$env:TEST_ENV="production"; npx playwright test --ui
```

## 📊 Reporting

Playwright generates an HTML report after execution. To view it, run:
```bash
npx playwright show-report
```