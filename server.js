const http = require('http');
const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'data', 'data.json');
const HTML_FILE = path.join(__dirname, 'index.html');
const PORT = process.env.PORT || 3000;

fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/api/data') {
    try {
      const data = fs.existsSync(DATA_FILE) ? fs.readFileSync(DATA_FILE, 'utf8') : '{}';
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(data);
    } catch (e) {
      console.error('Read error:', e);
      res.writeHead(500); res.end('error');
    }

  } else if (req.method === 'POST' && req.url === '/api/data') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        JSON.parse(body); // validate before writing
        const tmp = DATA_FILE + '.tmp';
        fs.writeFileSync(tmp, body, 'utf8');
        fs.renameSync(tmp, DATA_FILE); // atomic replace
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end('{"ok":true}');
      } catch (e) {
        console.error('Write error:', e);
        res.writeHead(400); res.end('invalid json');
      }
    });

  } else if (req.method === 'GET' && (req.url === '/' || req.url === '/index.html')) {
    try {
      const html = fs.readFileSync(HTML_FILE, 'utf8');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(html);
    } catch (e) {
      res.writeHead(404); res.end('not found');
    }

  } else {
    res.writeHead(404); res.end('not found');
  }
});

server.listen(PORT, () => console.log(`tasky running on :${PORT}`));
