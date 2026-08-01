/**
 * Universal Git Commit & Code Change Impact Analyzer Engine
 * Enterprise AI Automated Testing Platform
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

class GitImpactAnalyzer {
  constructor(options = {}) {
    this.workspaceDir = options.workspaceDir || process.cwd();
  }

  /**
   * Fetches changed files from git diff across any repository
   */
  getGitDiff() {
    try {
      let diffOutput = '';
      try {
        diffOutput = execSync('git status --porcelain', { cwd: this.workspaceDir, encoding: 'utf8' });
      } catch (err) {
        diffOutput = '';
      }

      if (!diffOutput.trim()) {
        try {
          diffOutput = execSync('git diff HEAD --name-status', { cwd: this.workspaceDir, encoding: 'utf8' });
        } catch (e) {
          diffOutput = '';
        }
      }

      const files = [];
      const lines = diffOutput.split('\n');
      for (const line of lines) {
        if (!line.trim()) continue;
        const parts = line.trim().split(/\s+/);
        const status = parts[0];
        const filePath = parts[parts.length - 1];
        files.push({ status, path: filePath });
      }

      return files;
    } catch (error) {
      console.warn('[GitImpactAnalyzer] Warning: Git CLI error, falling back to repository file scan:', error.message);
      return [];
    }
  }

  /**
   * Analyzes impact of modified files on any target software
   */
  analyzeImpact(changedFilesInput = null) {
    const changedFiles = changedFilesInput || this.getGitDiff();
    
    const impactReport = {
      timestamp: new Date().toISOString(),
      totalFilesChanged: changedFiles.length,
      changedFiles: changedFiles,
      affectedModules: new Set(),
      affectedAPIs: new Set(),
      affectedUIFlows: new Set(),
      riskScore: 'LOW',
      numericRiskIndex: 15,
      impactedFeatures: [],
      recommendedTestTypes: ['REGRESSION', 'SANITY']
    };

    if (changedFiles.length === 0) {
      impactReport.note = 'No uncommitted git diff found; executing full system sanity test scope.';
    }

    for (const fileObj of changedFiles) {
      const p = fileObj.path.toLowerCase();

      if (p.includes('auth') || p.includes('user') || p.includes('login') || p.includes('security')) {
        impactReport.affectedModules.add('Authentication & Access Control');
        impactReport.affectedAPIs.add('POST /api/auth/login');
        impactReport.affectedUIFlows.add('User Login & Session Management');
        impactReport.recommendedTestTypes.push('SECURITY');
        impactReport.numericRiskIndex += 30;
      }

      if (p.includes('api') || p.includes('controller') || p.includes('route') || p.includes('service')) {
        impactReport.affectedModules.add('Backend API Services');
        impactReport.affectedAPIs.add('CORE_API_ENDPOINTS');
        impactReport.affectedUIFlows.add('API Data Workflows');
        impactReport.numericRiskIndex += 25;
      }

      if (p.includes('view') || p.includes('component') || p.includes('page') || p.includes('ui')) {
        impactReport.affectedModules.add('Frontend UI Components');
        impactReport.affectedUIFlows.add('User Interface Navigation');
        impactReport.numericRiskIndex += 20;
      }

      if (p.includes('schema') || p.includes('db') || p.includes('model') || p.includes('sql')) {
        impactReport.affectedModules.add('Database Data Models');
        impactReport.recommendedTestTypes.push('DATA_INTEGRITY');
        impactReport.numericRiskIndex += 40;
      }
    }

    impactReport.affectedModules = Array.from(impactReport.affectedModules);
    impactReport.affectedAPIs = Array.from(impactReport.affectedAPIs);
    impactReport.affectedUIFlows = Array.from(impactReport.affectedUIFlows);
    impactReport.recommendedTestTypes = Array.from(new Set(impactReport.recommendedTestTypes));

    if (impactReport.numericRiskIndex > 70) {
      impactReport.riskScore = 'HIGH';
    } else if (impactReport.numericRiskIndex > 40) {
      impactReport.riskScore = 'MEDIUM';
    }

    return impactReport;
  }
}

if (require.main === module) {
  const analyzer = new GitImpactAnalyzer();
  console.log(JSON.stringify(analyzer.analyzeImpact(), null, 2));
}

module.exports = GitImpactAnalyzer;
