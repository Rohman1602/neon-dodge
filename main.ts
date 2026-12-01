// Neon Dodge — a tiny browser arcade game (Node 22, standard library only).
// The game is the self-contained index.html beside this file (canvas, no
// libraries, no network). This program serves it so it can be played.
//
//   node main.ts [port]        (default port 8080)
//   then open http://localhost:8080
//
// main.ts uses only plain JavaScript syntax (no TypeScript-only features),
// so it runs under any Node 22, with or without type stripping.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const port = Number(process.argv[2] ?? process.env.PORT ?? 8080);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.png': 'image/png',
};

const server = createServer(async (req, res) => {
  try {
    if (req.method !== 'GET' && req.method !== 'HEAD') throw 0;
    const url = new URL(req.url ?? '/', 'http://localhost');
    const rel = normalize(decodeURIComponent(url.pathname)).replace(/^\/+/, '');
    const file = join(here, rel === '' ? 'index.html' : rel);
    if (!file.startsWith(here)) throw 0;
    const data = await readFile(file);
    res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
    res.end(data);
  } catch {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('not found');
  }
});

server.listen(port, () => console.log(`Neon Dodge at http://localhost:${port}`));
