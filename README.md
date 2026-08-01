# 🤖 Universal Enterprise AI-Driven Automated Testing Platform

An independent, software-agnostic **AI Automated Testing Platform** that understands any software application like a QA Engineer, generates intelligent test cases dynamically, executes them with self-healing DOM locator resilience, performs multi-modal AI root-cause failure analysis, and provides an enterprise web dashboard and quality reports.

---

## 🌟 Key Capabilities

- **🌐 Software Agnostic**: Works out-of-the-box on **ANY web application or backend service** (React, Vue, Angular, Next.js, Node/Express, Python/FastAPI, Django, Java/Spring, Go, etc.).
- **🔍 Universal Target & Codebase Scanner**: Automatically scans target URLs, Swagger/OpenAPI specifications (`/api-docs`, `/openapi.json`), routes, and input forms.
- **⚡ Git Commit & Diff Impact Analyzer**: Detects changed files, maps dependency trees, and calculates risk scores.
- **🕷️ Autonomous Playwright UI Crawler**: Traverses routes, extracts DOM input fields, buttons, ARIA attributes, and constructs UI state transition graphs.
- **🧠 AI Test Suite Synthesizer**: Generates software-specific test suites (Auth, Validation, Boundary Values, Security, CRUD, API Health).
- **✨ Self-Healing Locator Engine**: Dynamically recovers from broken DOM selectors on-the-fly using semantic attributes.
- **💡 Multi-Modal AI Failure Analyst (RCA)**: Fuses stack traces, HAR network responses, visual DOM screenshots, and git diffs to generate developer code fix patches.
- **📊 Enterprise Command Center Dashboard**: Interactive web UI at `http://localhost:4000` with live metrics, dependency graphs, failure inspector, and HTML report exporter.

---

## 🚀 Quick Start & CLI Usage

```bash
# 1. Navigate to the standalone platform directory
cd c:\Users\harsh\Desktop\ai-testing-platform

# 2. Run AI Automated Testing Platform against ANY target application
node bin/ai-test-cli.js --target http://localhost:5173

# 3. Launch Enterprise Command Center Dashboard
npm run dashboard
# Open http://localhost:4000 in your browser
```

---

## 🛠️ CLI Options & Flags

```bash
node bin/ai-test-cli.js [OPTIONS]

Options:
  --target <URL>     Target web application URL (default: http://localhost:5173)
  --api <URL>        Target backend API URL (default: http://localhost:5000)
  --repo <PATH>      Target software git repository directory (default: ./)
  --output <DIR>     Output directory for reports and telemetry (default: ./reports)
  --help             Show CLI help options
```
