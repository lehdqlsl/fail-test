import http from 'node:http';

// Scenario A: Require DATABASE_URL
const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
  console.error('FATAL: DATABASE_URL environment variable is required');
  process.exit(1);
}

// Scenario B: Listen on 8080 (not 3000)
const PORT = parseInt(process.env.PORT || '8080', 10);

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status: 'ok', db: DATABASE_URL.slice(0, 20) + '...' }));
  }
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Fail test app running');
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on :${PORT} with DB: ${DATABASE_URL.slice(0, 20)}...`);
});
