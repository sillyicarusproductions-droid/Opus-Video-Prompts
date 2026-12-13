// Local server for rendering the film: serves this folder to film.html and saves the frames it posts back.
// usage: node film-server.js <frames-dir>    then open http://127.0.0.1:5174/film.html in a (headless) browser.
// It exits by itself when the page reports it has finished.
import http from 'node:http';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';

const root = import.meta.dirname;
const out = resolve(process.argv[2] ?? 'frames');
await mkdir(out, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.json': 'application/json' };

const body = async (req) => {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  return Buffer.concat(chunks);
};

const server = http.createServer(async (req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  try {
    if (req.method === 'POST') {
      const frame = path.match(/^\/frame\/(\d+)$/);
      if (frame) {
        await writeFile(join(out, `frame-${frame[1].padStart(4, '0')}.jpg`), await body(req));
        if (frame[1] % 30 === 0) console.log(`frame ${frame[1]}`);
      } else if (path === '/log') {
        console.log(`page: ${await body(req)}`);
      } else if (path === '/done') {
        console.log('done');
        res.on('finish', () => server.close());
      } else return res.writeHead(404).end();
      return res.end();
    }
    const file = normalize(join(root, decodeURIComponent(path)));
    if (!file.startsWith(root + '/')) return res.writeHead(403).end(); // stay inside the project folder
    const data = await readFile(file); // read first, so a missing file still gets a 404
    res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(data);
  } catch (e) {
    if (!res.headersSent) res.writeHead(404);
    res.end(e.message);
  }
});
server.listen(5174, '127.0.0.1', () => console.log(`serving on http://127.0.0.1:5174, saving frames to ${out}`));
