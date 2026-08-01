/**
 * Universal Enterprise Dashboard Command Center Server
 * Enterprise AI Automated Testing Platform
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.DASHBOARD_PORT || 4000;

class DashboardServer {
  start() {
    const server = http.createServer((req, res) => {
      if (req.url === '/api/telemetry') {
        const memoryPath = path.join(__dirname, '../ai-test-memory.json');
        let memory = {};
        if (fs.existsSync(memoryPath)) {
          memory = JSON.parse(fs.readFileSync(memoryPath, 'utf8'));
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({
          status: 'ONLINE',
          platform: 'Universal Enterprise AI Automated Testing Platform',
          knowledgeBase: memory
        }));
      }

      const htmlPath = path.join(__dirname, 'index.html');
      if (fs.existsSync(htmlPath)) {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        return fs.createReadStream(htmlPath).pipe(res);
      } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Dashboard Interface Not Found');
      }
    });

    server.listen(PORT, () => {
      console.log(`\n===============================================================`);
      console.log(`🚀 Universal AI Testing Command Center running on http://localhost:${PORT}`);
      console.log(`===============================================================\n`);
    });
  }
}

if (require.main === module) {
  new DashboardServer().start();
}

module.exports = DashboardServer;
