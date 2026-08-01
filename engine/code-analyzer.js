/**
 * Deep Codebase Reader & AST Inspector Engine
 * Enterprise AI Automated Testing Platform
 */

const fs = require('fs');
const path = require('path');

class CodeAnalyzer {
  constructor(options = {}) {
    this.repoPath = options.repoPath || process.cwd();
    this.supportedExtensions = ['.js', '.jsx', '.ts', '.tsx', '.py', '.java', '.go'];
  }

  /**
   * Recursively walks repository directory to discover source code files
   */
  walkDir(dir, fileList = []) {
    if (!fs.existsSync(dir)) return fileList;

    const files = fs.readdirSync(dir);
    for (const file of files) {
      if (file === 'node_modules' || file === '.git' || file === 'dist' || file === 'build') continue;
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      if (stat.isDirectory()) {
        this.walkDir(filePath, fileList);
      } else {
        const ext = path.extname(file).toLowerCase();
        if (this.supportedExtensions.includes(ext)) {
          fileList.push(filePath);
        }
      }
    }
    return fileList;
  }

  /**
   * Reads and analyzes source files to extract API endpoints, functions, validation rules, and components
   */
  async analyzeCodebase() {
    console.log(`[CodeAnalyzer] 🔍 Deeply analyzing source code in ${this.repoPath}...`);

    const sourceFiles = this.walkDir(this.repoPath);
    console.log(`[CodeAnalyzer] Found ${sourceFiles.length} source code files for static AST analysis.`);

    const analysisReport = {
      timestamp: new Date().toISOString(),
      repoPath: this.repoPath,
      totalSourceFiles: sourceFiles.length,
      analyzedFiles: [],
      discoveredAPIs: [],
      discoveredFunctions: [],
      discoveredValidationRules: [],
      discoveredUIComponents: []
    };

    for (const filePath of sourceFiles) {
      try {
        const content = fs.readFileSync(filePath, 'utf8');
        const relativePath = path.relative(this.repoPath, filePath).replace(/\\/g, '/');

        const fileAnalysis = {
          relativePath,
          linesOfCode: content.split('\n').length,
          functionsExtracted: [],
          routesExtracted: [],
          validationsExtracted: []
        };

        // 1. Extract API Routes (Express, Router, FastAPI, etc.)
        const routeRegex = /(?:router|app)\.(get|post|put|delete|patch)\(\s*['"]([^'"]+)['"]/gi;
        let routeMatch;
        while ((routeMatch = routeRegex.exec(content)) !== null) {
          const method = routeMatch[1].toUpperCase();
          const routePath = routeMatch[2];
          const routeInfo = { method, path: routePath, file: relativePath };
          fileAnalysis.routesExtracted.push(routeInfo);
          analysisReport.discoveredAPIs.push(routeInfo);
        }

        // 2. Extract Function Signatures (const foo = async (req, res) => ... or function foo(...))
        const funcRegex = /(?:const|function|async function)\s+([a-zA-Z0-9_$]+)\s*=\s*(?:async\s*)?\(([^)]*)\)|function\s+([a-zA-Z0-9_$]+)\s*\(([^)]*)\)/g;
        let funcMatch;
        while ((funcMatch = funcRegex.exec(content)) !== null) {
          const funcName = funcMatch[1] || funcMatch[3];
          const params = funcMatch[2] || funcMatch[4] || '';
          if (funcName && !['if', 'for', 'while', 'switch', 'catch'].includes(funcName)) {
            const funcInfo = { name: funcName, params: params.trim(), file: relativePath };
            fileAnalysis.functionsExtracted.push(funcInfo);
            analysisReport.discoveredFunctions.push(funcInfo);
          }
        }

        // 3. Extract Validation & Boundary Conditions (if (!email), if (length < 8), throw error)
        const validationRegex = /if\s*\(([^)]+)\)\s*\{[^}]*(?:return res\.status\((\d+)\)|throw new Error)/g;
        let valMatch;
        while ((valMatch = validationRegex.exec(content)) !== null) {
          const condition = valMatch[1].trim();
          const statusCode = valMatch[2] || '400';
          const valInfo = { condition, expectedStatusCode: statusCode, file: relativePath };
          fileAnalysis.validationsExtracted.push(valInfo);
          analysisReport.discoveredValidationRules.push(valInfo);
        }

        // 4. Extract React/HTML UI Form Elements (input[name="..."], button)
        const inputRegex = /<input[^>]+name=['"]([^'"]+)['"]/gi;
        let inputMatch;
        while ((inputMatch = inputRegex.exec(content)) !== null) {
          const inputName = inputMatch[1];
          analysisReport.discoveredUIComponents.push({ type: 'INPUT', name: inputName, file: relativePath });
        }

        analysisReport.analyzedFiles.push(fileAnalysis);
      } catch (err) {
        console.warn(`[CodeAnalyzer] Warning: Failed reading ${filePath}:`, err.message);
      }
    }

    console.log(`[CodeAnalyzer] AST Analysis Complete! Extracted ${analysisReport.discoveredAPIs.length} API routes, ${analysisReport.discoveredFunctions.length} functions, and ${analysisReport.discoveredValidationRules.length} code validation rules.`);
    return analysisReport;
  }
}

if (require.main === module) {
  const analyzer = new CodeAnalyzer({ repoPath: process.cwd() });
  analyzer.analyzeCodebase().then(res => console.log(JSON.stringify(res, null, 2)));
}

module.exports = CodeAnalyzer;
