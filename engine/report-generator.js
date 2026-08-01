/**
 * Universal & Deep Code Analysis Report Generator Engine
 * Enterprise AI Automated Testing Platform
 */

const fs = require('fs');
const path = require('path');

class ReportGenerator {
  constructor(options = {}) {
    this.outputDir = options.outputDir || path.join(__dirname, '../reports');
    if (!fs.existsSync(this.outputDir)) {
      fs.mkdirSync(this.outputDir, { recursive: true });
    }
  }

  generateHtmlReport(targetScan, impactReport, testSuites, executionResults, failureAnalyses, codeAnalysis = null) {
    console.log('[ReportGenerator] Compiling Deep Code Analysis Quality Report...');

    const passRate = Math.round((executionResults.totalPassed / (executionResults.totalPassed + executionResults.totalFailed || 1)) * 100);
    const timestamp = new Date().toLocaleString();

    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Deep Code Analysis & AI Automated Test Report</title>
  <style>
    :root {
      --bg-main: #0f172a;
      --bg-card: #1e293b;
      --text-main: #f8fafc;
      --text-muted: #94a3b8;
      --accent-blue: #38bdf8;
      --accent-purple: #c084fc;
      --accent-green: #22c55e;
      --accent-red: #ef4444;
      --border-color: #334155;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: system-ui, sans-serif; background: var(--bg-main); color: var(--text-main); padding: 2rem; }
    .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-color); padding-bottom: 1rem; margin-bottom: 2rem; }
    .header h1 { color: var(--accent-blue); font-size: 1.6rem; }
    .metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 2rem; }
    .card { background: var(--bg-card); border: 1px solid var(--border-color); border-radius: 10px; padding: 1.2rem; text-align: center; }
    .card .val { font-size: 2rem; font-weight: 700; }
    .card .lbl { font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase; margin-top: 0.2rem; }
    .section { background: var(--bg-card); border: 1px solid var(--border-color); border-radius: 10px; padding: 1.5rem; margin-bottom: 1.5rem; }
    .section-title { font-size: 1.2rem; color: var(--accent-blue); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem; }
    table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
    th, td { padding: 0.75rem; border-bottom: 1px solid var(--border-color); font-size: 0.9rem; text-align: left; }
    th { background: #0f172a; color: var(--text-muted); }
    .badge { padding: 0.2rem 0.6rem; border-radius: 12px; font-size: 0.75rem; font-weight: 600; display: inline-block; }
    .badge-pass { background: rgba(34, 197, 94, 0.2); color: var(--accent-green); }
    .badge-fail { background: rgba(239, 68, 68, 0.2); color: var(--accent-red); }
    .badge-heal { background: rgba(56, 189, 248, 0.2); color: var(--accent-blue); }
    code, pre { font-family: monospace; }
    pre { background: #090d16; padding: 0.85rem; border-radius: 6px; color: var(--accent-blue); font-size: 0.82rem; overflow-x: auto; margin-top: 0.5rem; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <h1>🤖 Deep Code Analysis & AI Automated Test Execution Report</h1>
      <p style="color: var(--text-muted);">Target Repo: <code>${targetScan.repoPath || process.cwd()}</code> | Target URL: <code>${targetScan.targetUrl || 'http://localhost:5173'}</code></p>
    </div>
    <div style="color: var(--text-muted); font-size: 0.85rem;">
      Generated: ${timestamp}<br>
      Run ID: <code>${executionResults.runId}</code>
    </div>
  </div>

  <div class="metrics">
    <div class="card">
      <div class="val" style="color: var(--accent-green);">${passRate}%</div>
      <div class="lbl">Quality Pass Rate</div>
    </div>
    <div class="card">
      <div class="val" style="color: var(--accent-purple);">${codeAnalysis ? codeAnalysis.totalSourceFiles : 0}</div>
      <div class="lbl">Analyzed Source Files</div>
    </div>
    <div class="card">
      <div class="val" style="color: var(--accent-blue);">${codeAnalysis ? codeAnalysis.discoveredAPIs.length : 0}</div>
      <div class="lbl">Extracted API Routes</div>
    </div>
    <div class="card">
      <div class="val" style="color: var(--accent-green);">${codeAnalysis ? codeAnalysis.discoveredFunctions.length : 0}</div>
      <div class="lbl">Extracted Functions</div>
    </div>
  </div>

  ${codeAnalysis ? `
  <div class="section">
    <div class="section-title">🔍 Static Code Inspection Matrix & AST Extraction</div>
    <p><strong>Total Files Analyzed:</strong> ${codeAnalysis.totalSourceFiles} source files</p>
    <p style="margin-top: 0.4rem;"><strong>Extracted Code Validation Guards:</strong> ${codeAnalysis.discoveredValidationRules.length} rules</p>
    <table>
      <thead>
        <tr>
          <th>Source File</th>
          <th>Extracted Routes & Handlers</th>
          <th>Extracted Functions</th>
          <th>Lines of Code</th>
        </tr>
      </thead>
      <tbody>
        ${codeAnalysis.analyzedFiles.slice(0, 10).map(f => `
        <tr>
          <td><code>${f.relativePath}</code></td>
          <td>${f.routesExtracted.map(r => `<span class="badge badge-heal">${r.method} ${r.path}</span>`).join(' ') || '—'}</td>
          <td>${f.functionsExtracted.map(fn => `<code>${fn.name}()</code>`).join(', ') || '—'}</td>
          <td>${f.linesOfCode}</td>
        </tr>
        `).join('')}
      </tbody>
    </table>
  </div>
  ` : ''}

  <div class="section">
    <div class="section-title">🧪 Synthesized Code-Level AI Test Suite Breakdown</div>
    <table>
      <thead>
        <tr>
          <th>Scenario ID</th>
          <th>Scenario Name</th>
          <th>Source Context</th>
          <th>Status</th>
          <th>Duration</th>
        </tr>
      </thead>
      <tbody>
        ${executionResults.suiteResults.flatMap(s => s.scenarioResults).map(sc => `
        <tr>
          <td><code>${sc.id}</code></td>
          <td>${sc.name}</td>
          <td><code>${sc.sourceFile || 'Codebase AST'}</code></td>
          <td><span class="badge ${sc.status === 'PASSED' ? 'badge-pass' : 'badge-fail'}">${sc.status}</span></td>
          <td>${sc.durationMs}ms</td>
        </tr>
        `).join('')}
      </tbody>
    </table>
  </div>
</body>
</html>`;

    const reportPath = path.join(this.outputDir, 'ai-test-report.html');
    fs.writeFileSync(reportPath, htmlContent);
    console.log(`[ReportGenerator] Deep Code Quality Report successfully generated at ${reportPath}`);
    return reportPath;
  }
}

if (require.main === module) {
  const gen = new ReportGenerator();
  gen.generateHtmlReport({}, {}, [], { runId: 'RUN_1', totalPassed: 1, totalFailed: 0, totalHealedLocators: 0, suiteResults: [] }, []);
}

module.exports = ReportGenerator;
