#!/usr/bin/env node

/**
 * Universal Enterprise AI Automated Testing Platform CLI
 * Deep Codebase Analyzer & AI Code Test Synthesizer Edition
 */

const path = require('path');
const CodeAnalyzer = require('../engine/code-analyzer');
const AICodeTestSynthesizer = require('../engine/ai-code-test-synthesizer');
const TargetScanner = require('../engine/target-scanner');
const GitImpactAnalyzer = require('../engine/git-impact-analyzer');
const AutonomousCrawler = require('../engine/autonomous-crawler');
const ExecutionEngine = require('../engine/execution-engine');
const AIFailureAnalyst = require('../engine/ai-failure-analyst');
const ReportGenerator = require('../engine/report-generator');

function parseArgs() {
  const args = process.argv.slice(2);
  const options = {
    targetUrl: 'http://localhost:5173',
    apiUrl: 'http://localhost:5000',
    repoPath: process.cwd(),
    outputDir: path.join(process.cwd(), 'reports')
  };

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--target' && args[i + 1]) {
      options.targetUrl = args[i + 1];
      i++;
    } else if (args[i] === '--api' && args[i + 1]) {
      options.apiUrl = args[i + 1];
      i++;
    } else if (args[i] === '--repo' && args[i + 1]) {
      options.repoPath = args[i + 1];
      i++;
    } else if (args[i] === '--output' && args[i + 1]) {
      options.outputDir = args[i + 1];
      i++;
    }
  }

  return options;
}

async function runUniversalPipeline() {
  const opts = parseArgs();

  console.log('\n===============================================================');
  console.log('🤖 Enterprise AI Automated Testing Platform');
  console.log(`📁 Codebase Repository  : ${opts.repoPath}`);
  console.log(`🎯 Target Application URL : ${opts.targetUrl}`);
  console.log(`🌐 Backend API Endpoint  : ${opts.apiUrl}`);
  console.log('===============================================================\n');

  // Step 1: Deep Codebase AST Analysis
  console.log('▶ STEP 1: Deeply Analyzing Source Code AST & Extracting Handlers/Functions...');
  const codeAnalyzer = new CodeAnalyzer({ repoPath: opts.repoPath });
  const codeAnalysis = await codeAnalyzer.analyzeCodebase();

  // Step 2: Target & Endpoint Scanner
  console.log('\n▶ STEP 2: Scanning Target Codebase Architecture...');
  const scanner = new TargetScanner({ targetUrl: opts.targetUrl, apiUrl: opts.apiUrl, repoPath: opts.repoPath });
  const targetScan = await scanner.scan();

  // Step 3: Git Commit Impact Analysis
  console.log('\n▶ STEP 3: Running Git Change Impact & Risk Assessment...');
  const gitAnalyzer = new GitImpactAnalyzer({ workspaceDir: opts.repoPath });
  const impactReport = gitAnalyzer.analyzeImpact();
  console.log(`✓ Change Risk Score: ${impactReport.riskScore} (${impactReport.numericRiskIndex}/100)`);

  // Step 4: Autonomous Playwright Web Crawl
  console.log('\n▶ STEP 4: Launching Autonomous Application Web Crawler...');
  const crawler = new AutonomousCrawler({ targetUrl: opts.targetUrl });
  const uiGraph = await crawler.crawl(targetScan);

  // Step 5: Semantic Code-Level AI Test Synthesis
  console.log('\n▶ STEP 5: Synthesizing Code-Level AI Test Suites from AST Metadata...');
  const codeSynthesizer = new AICodeTestSynthesizer({ outputDir: path.join(opts.outputDir, '../generated-tests') });
  const testGen = codeSynthesizer.synthesizeCodeTests(codeAnalysis, impactReport, uiGraph, opts.targetUrl);

  // Step 6: Multi-Modal Telemetry Test Execution
  console.log('\n▶ STEP 6: Running Multi-Modal Telemetry Execution Engine...');
  const executionEngine = new ExecutionEngine({ targetBaseUrl: opts.apiUrl, artifactsDir: path.join(opts.outputDir, '../artifacts') });
  const execResults = await executionEngine.runSuites(testGen.testSuites);

  // Step 7: AI Failure Analyst & RCA Update
  console.log('\n▶ STEP 7: Multi-Modal AI Failure Root-Cause Analysis (RCA)...');
  const failureAnalyst = new AIFailureAnalyst();
  const failureAnalyses = failureAnalyst.analyzeFailures(execResults, impactReport);

  // Step 8: Deep Quality Report Compilation
  console.log('\n▶ STEP 8: Compiling Deep Code Quality & Test Report...');
  const reportGenerator = new ReportGenerator({ outputDir: opts.outputDir });
  const reportPath = reportGenerator.generateHtmlReport(targetScan, impactReport, testGen.testSuites, execResults, failureAnalyses, codeAnalysis);

  console.log('\n===============================================================');
  console.log('🎉 Deep AI Codebase Analysis & Automated Testing Complete!');
  console.log(`📄 Enterprise Quality Report: ${reportPath}`);
  console.log('===============================================================\n');
}

if (require.main === module) {
  runUniversalPipeline().catch(err => {
    console.error('CLI Execution Error:', err);
    process.exit(1);
  });
}

module.exports = runUniversalPipeline;
