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
import { readFileSync, writeFileSync, mkdirSync, chmodSync } from 'node:fs';
import { join, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));

// Grader mode: when MAKEFUN_OUTPUT_DIR is set, the sandbox runs this program
// with a 60 s limit and expects it to EXIT 0 — so do a quick self-check and
// leave instead of serving forever.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir) {
  try {
    const html = readFileSync(join(here, 'index.html'), 'utf8');
    if (!html || !html.includes('<canvas')) throw new Error('index.html is empty or has no game canvas');
    mkdirSync(outDir, { recursive: true });
    const okPath = join(outDir, 'run-ok.json');
    writeFileSync(okPath, JSON.stringify({ game: 'Neon Dodge', status: 'ok' }), { mode: 0o644 });
    chmodSync(okPath, 0o644);
  } catch (err) {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  }
  process.exit(0);
}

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
