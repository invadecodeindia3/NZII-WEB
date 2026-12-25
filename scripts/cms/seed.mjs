/**
 * npm run cms:seed            puts what the website shows today into Sanity (pages that are not there yet)
 * npm run cms:seed -- --force  replaces the pages in Sanity with the website's own content (edits there are lost)
 * npm run cms:seed -- --only=home,news   only those pages
 * npm run cms:seed -- --add-missing   adds to the pages in Sanity only the fields they don't have yet (new places
 *                                     on the site); everything already in Sanity, edited or not, stays as it is
 *
 * Reads scripts/cms/seed-content.json (from `npm run cms:extract`), uploads each picture and PDF it names from
 * public/ (once: Sanity keeps one copy of a file), and writes one document per page: `page-<page>`.
 * Each uploaded picture remembers the site's own file (local, localSm, localXl) and the upload (seed): while the
 * picture in Sanity is still that one, the site keeps serving its own file, with its smaller versions.
 * Uses the Sanity login on this computer (~/.config/sanity/config.json, from `npx sanity login`).
 */
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const PROJECT = 'bz23ff6t';
const DATASET = 'production';
const API = `https://${PROJECT}.api.sanity.io/v2023-05-03`;

const args = process.argv.slice(2);
const force = args.includes('--force');
const addMissing = args.includes('--add-missing');
const only = (args.find((a) => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean);

const token = JSON.parse(fs.readFileSync(path.join(os.homedir(), '.config/sanity/config.json'), 'utf8')).authToken;
if (!token) throw new Error('No Sanity login on this computer: run `npx sanity login` in studio/ first.');
const auth = { Authorization: `Bearer ${token}` };

const content = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/cms/seed-content.json'), 'utf8'));

const TYPES = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', svg: 'image/svg+xml', gif: 'image/gif', pdf: 'application/pdf' };
const uploaded = {};
const upload = async (kind, local) => {
  const file = local.split('?')[0];
  if (uploaded[file]) return uploaded[file];
  const bytes = fs.readFileSync(path.join(ROOT, 'public', file));
  const ext = file.split('.').pop().toLowerCase();
  const res = await fetch(`${API}/assets/${kind}/${DATASET}?filename=${encodeURIComponent(path.basename(file))}`, {
    method: 'POST',
    headers: { ...auth, 'Content-Type': TYPES[ext] || 'application/octet-stream' },
    body: bytes,
  });
  if (!res.ok) throw new Error(`upload ${file}: ${res.status} ${await res.text()}`);
  const j = await res.json();
  uploaded[file] = j.document._id;
  process.stdout.write('.');
  return uploaded[file];
};

const resolve = async (v) => {
  if (Array.isArray(v)) {
    const out = [];
    for (const x of v) out.push(await resolve(x));
    return out;
  }
  if (!v || typeof v !== 'object') return v;
  if (v._type === 'image' && v._local) {
    const id = await upload('images', v._local.src);
    const out = { _type: 'image', asset: { _type: 'reference', _ref: id }, local: v._local.src, seed: id };
    if (v._local.sm) out.localSm = v._local.sm;
    if (v._local.xl) out.localXl = v._local.xl;
    if (v.alt) out.alt = v.alt;
    return out;
  }
  if (v._type === 'file' && v._localFile) {
    const id = await upload('files', v._localFile);
    return { _type: 'file', asset: { _type: 'reference', _ref: id }, local: v._localFile, seed: id };
  }
  const out = {};
  for (const [k, x] of Object.entries(v)) out[k] = await resolve(x);
  return out;
};

const existing = new Set(
  (await (await fetch(`${API}/data/query/${DATASET}?query=${encodeURIComponent('*[string::startsWith(_id, "page-")]._id')}`, { headers: auth })).json()).result,
);

const mutations = [];
// --add-missing: the fields the site has that the page in Sanity does not, as dotted paths ('globe', 'hero.x')
const missing = (want, have, prefix, out) => {
  for (const [k, v] of Object.entries(want)) {
    const p = prefix ? `${prefix}.${k}` : k;
    if (!have || have[k] === undefined) out.push([p, v]);
    else if (v && typeof v === 'object' && !Array.isArray(v) && !v._type && typeof have[k] === 'object') missing(v, have[k], p, out);
  }
  return out;
};
if (addMissing) {
  for (const [page, body] of Object.entries(content)) {
    if (only.length && !only.includes(page)) continue;
    const _id = `page-${page}`;
    const have = (await (await fetch(`${API}/data/query/${DATASET}?query=${encodeURIComponent(`*[_id=="${_id}"][0]`)}`, { headers: auth })).json()).result;
    if (!have) { console.log(`${_id}: not in Sanity, run without --add-missing`); continue; }
    const add = missing(body, have, '', []);
    if (!add.length) continue;
    const set = {};
    for (const [p, v] of add) set[p] = await resolve(v);
    console.log(`\n${_id}: adding ${add.map((a) => a[0]).join(', ')}`);
    mutations.push({ patch: { id: _id, set } });
  }
}
for (const [page, body] of addMissing ? [] : Object.entries(content)) {
  if (only.length && !only.includes(page)) continue;
  const _id = `page-${page}`;
  if (existing.has(_id) && !force) {
    console.log(`\n${_id}: already in Sanity, left as it is (use --force to replace it)`);
    continue;
  }
  process.stdout.write(`\n${_id} `);
  const doc = { _id, _type: `v4_${page}`, ...(await resolve(body)) };
  mutations.push({ createOrReplace: doc });
}

if (mutations.length) {
  const res = await fetch(`${API}/data/mutate/${DATASET}?returnIds=true`, {
    method: 'POST',
    headers: { ...auth, 'Content-Type': 'application/json' },
    body: JSON.stringify({ mutations }),
  });
  if (!res.ok) throw new Error(`write: ${res.status} ${await res.text()}`);
  console.log(`\n${mutations.length} pages written, ${Object.keys(uploaded).length} files uploaded`);
} else console.log('\nnothing to write');
