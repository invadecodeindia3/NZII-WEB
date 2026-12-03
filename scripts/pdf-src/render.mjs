// Print every HTML file in build/ to PDF with headless Chrome (needs Google Chrome and an internet connection
// for the Google Fonts). Usage: node render.mjs [outDir]   (default: ../../public/assets/docs/open-calls)
import { spawn } from 'node:child_process';
import { mkdtempSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const build = join(here, 'build');
const out = resolve(process.argv[2] || join(here, '..', '..', 'public', 'assets', 'docs', 'open-calls'));
mkdirSync(out, { recursive: true });
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'nzii-pdf-'))}`, '--no-first-run', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let list;
for (let i = 0; i < 60 && !list; i++) { try { list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); } catch { await sleep(150); } }
const ws = new WebSocket(list.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Page.enable');

const footer = `<div style="width:100%;padding:0 17mm;display:flex;justify-content:space-between;font:400 7pt Inter,Helvetica,Arial,sans-serif;color:#1d3658;-webkit-print-color-adjust:exact">
  <span>Net Zero India Initiative · School of Public Policy, IIT Delhi</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`;

for (const f of readdirSync(build).filter((x) => x.endsWith('.html') && !x.includes('General_Guidelines')).sort()) {
  await send('Page.navigate', { url: 'file://' + join(build, f) });
  await sleep(600);
  await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => document.fonts.size)', awaitPromise: true });
  await sleep(300);
  const r = await send('Page.printToPDF', {
    printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true,
    headerTemplate: '<span></span>', footerTemplate: footer,
  });
  writeFileSync(join(out, f.replace(/\.html$/, '.pdf')), Buffer.from(r.result.data, 'base64'));
  console.log('wrote', f.replace(/\.html$/, '.pdf'));
}
ws.close(); chrome.kill();
