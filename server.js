const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const STATIC_FILES = {
  '/':              { file: 'index.html',    type: 'text/html; charset=utf-8' },
  '/index.html':    { file: 'index.html',    type: 'text/html; charset=utf-8' },
  '/manifest.json': { file: 'manifest.json', type: 'application/manifest+json; charset=utf-8' },
  '/sw.js':         { file: 'sw.js',         type: 'application/javascript; charset=utf-8' },
  '/icon.svg':      { file: 'icon.svg',      type: 'image/svg+xml' }
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  const entry = STATIC_FILES[urlPath];
  if (entry) {
    const filePath = path.join(__dirname, entry.file);
    fs.readFile(filePath, (err, content) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Internal Server Error');
        return;
      }
      res.writeHead(200, { 'Content-Type': entry.type });
      res.end(content);
    });
    return;
  }
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not Found');
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`🏫 萌寵學園郵箱已啟動：http://localhost:${PORT}/`);
});
