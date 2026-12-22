const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 3456;
const ROOT_DIR = __dirname;
const MAPS_DIR = path.join(ROOT_DIR, 'maps');

if (!fs.existsSync(MAPS_DIR)) {
  fs.mkdirSync(MAPS_DIR, { recursive: true });
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(JSON.stringify(data));
}

function sanitizeMdFilename(raw) {
  const base = path.basename(decodeURIComponent(raw || '')).trim();
  if (!base || base.includes('..') || base.includes('/') || base.includes('\\')) return null;
  const withExt = /\.md$/i.test(base) ? base : `${base}.md`;
  if (!/^[^<>:"|?*\x00-\x1f]+\.md$/i.test(withExt)) return null;
  const full = path.resolve(MAPS_DIR, withExt);
  if (!full.startsWith(MAPS_DIR + path.sep)) return null;
  return { name: withExt, fullPath: full };
}

function listMdFiles() {
  const entries = fs.readdirSync(MAPS_DIR, { withFileTypes: true });
  const files = entries
    .filter(e => e.isFile() && /\.md$/i.test(e.name))
    .map(e => {
      const fullPath = path.join(MAPS_DIR, e.name);
      const stat = fs.statSync(fullPath);
      const content = fs.readFileSync(fullPath, 'utf8');
      return {
        fileName: e.name,
        updatedAt: Math.round(stat.mtimeMs),
        content
      };
    })
    .sort((a, b) => b.updatedAt - a.updatedAt);

  // Keep maps/index.json in sync automatically for static hosting / Live Server
  try {
    const manifestPath = path.join(MAPS_DIR, 'index.json');
    const names = files.map(f => f.fileName);
    const nextManifest = JSON.stringify(names, null, 2) + '\n';
    const prevManifest = fs.existsSync(manifestPath) ? fs.readFileSync(manifestPath, 'utf8') : '';
    if (prevManifest !== nextManifest) {
      fs.writeFileSync(manifestPath, nextManifest, 'utf8');
    }
  } catch (err) {
    console.warn('Could not sync maps/index.json:', err.message);
  }

  return files;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 5 * 1024 * 1024) {
        reject(new Error('Payload too large'));
        req.destroy();
      }
    });
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = urlObj.pathname;

  // API: list all .md files in maps/
  if (pathname === '/api/maps' && req.method === 'GET') {
    try {
      const files = listMdFiles();
      return sendJson(res, 200, { folder: 'maps', files });
    } catch (err) {
      return sendJson(res, 500, { error: err.message });
    }
  }

  // API: save or delete a .md file in maps/
  if (pathname.startsWith('/api/maps/')) {
    const rawName = pathname.slice('/api/maps/'.length);
    const safe = sanitizeMdFilename(rawName);
    if (!safe) return sendJson(res, 400, { error: 'Tên file không hợp lệ' });

    if (req.method === 'PUT') {
      try {
        const rawBody = await readBody(req);
        let content = rawBody;
        if ((req.headers['content-type'] || '').includes('application/json')) {
          const parsed = JSON.parse(rawBody || '{}');
          content = typeof parsed.content === 'string' ? parsed.content : '';
        }
        fs.writeFileSync(safe.fullPath, content, 'utf8');
        listMdFiles(); // refresh index.json
        const stat = fs.statSync(safe.fullPath);
        return sendJson(res, 200, { fileName: safe.name, updatedAt: Math.round(stat.mtimeMs) });
      } catch (err) {
        return sendJson(res, 500, { error: err.message });
      }
    }

    if (req.method === 'DELETE') {
      try {
        if (fs.existsSync(safe.fullPath)) {
          fs.unlinkSync(safe.fullPath);
          listMdFiles(); // refresh index.json
        }
        return sendJson(res, 200, { deleted: safe.name });
      } catch (err) {
        return sendJson(res, 500, { error: err.message });
      }
    }

    return sendJson(res, 405, { error: 'Method not allowed' });
  }

  // Static files
  let relPath = pathname === '/' ? '/index.html' : decodeURIComponent(pathname);
  const fullPath = path.resolve(ROOT_DIR, '.' + relPath);
  if (!fullPath.startsWith(ROOT_DIR)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.stat(fullPath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404);
      return res.end('Not found');
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache'
    });
    fs.createReadStream(fullPath).pipe(res);
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`XMind Web đang chạy tại: http://localhost:${PORT}`);
  console.log(`Thư mục Markdown tự động đồng bộ: ${MAPS_DIR}`);
});
