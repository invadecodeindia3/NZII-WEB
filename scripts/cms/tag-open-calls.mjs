/**
 * node scripts/cms/tag-open-calls.mjs
 *
 * Marks every piece of text and every picture on the Open Calls microsite (public/open-calls/index.html) with the
 * place in Sanity it comes from: data-cms="openCalls.<page>.<section>.<field>" (data-cms-rich when the text has
 * links or formatting, data-cms-img for a picture). The EOI form's own questions are left as they are.
 * Safe to run again: marked elements keep their keys, new ones get the next free key.
 */
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const { parse } = createRequire(path.join(ROOT, 'studio/package.json'))('parse5');
const FILE = path.join(ROOT, 'public/open-calls/index.html');
const html = fs.readFileSync(FILE, 'utf8');
const doc = parse(html, { sourceCodeLocationInfo: true });

const VIEWS = { 'open-calls': 'home', 'all-calls': 'allCalls', guidelines: 'guidelines', faqs: 'faqs', apply: 'eoiForm', submitted: 'afterSending', privacy: 'privacy' };
// filled in by the page's script: their text comes from the calls and dates, not from here
const SCRIPT_FILLED = new Set(['crumb', 'g-status', 'g-calls', 'feature', 'theme-list', 'call-list', 'filters', 'round-dates', 'faq-list', 'sub-summary', 'call', 'side-call', 'apply-when']);
const SKIP_TAGS = new Set(['script', 'style', 'svg', 'noscript', 'template', 'form', 'textarea', 'input']);
const INLINE = new Set(['a', 'b', 'strong', 'em', 'i', 'span', 'br', 'small', 'time', 'abbr', 'sup', 'sub']);

const attr = (el, n) => (el.attrs || []).find((a) => a.name === n)?.value;
const hasClass = (el, c) => (attr(el, 'class') || '').split(/\s+/).includes(c);
const kids = (el) => el.childNodes || [];
const directText = (el) => kids(el).some((c) => c.nodeName === '#text' && /[A-Za-z]{2,}/.test(c.value));
const textOf = (el) => kids(el).map((c) => (c.nodeName === '#text' ? c.value : c.tagName && attr(c, 'aria-hidden') !== 'true' && !hasClass(c, 'sr-only') ? textOf(c) : '')).join('');
const camel = (s) => s.replace(/[^A-Za-z0-9]+(.)/g, (m, c) => c.toUpperCase()).replace(/^[A-Z]/, (c) => c.toLowerCase());

const role = (el) => {
  const t = el.tagName;
  if (t === 'h1') return 'title';
  if (t === 'h2') return 'heading';
  if (t === 'h3' || t === 'h4') return 'subheading';
  if (t === 'button' || (t === 'a' && hasClass(el, 'btn'))) return 'button';
  if (t === 'a') return 'link';
  if (hasClass(el, 'label') || hasClass(el, 'eyebrow')) return 'label';
  if (t === 'li' || t === 'dt' || t === 'dd') return 'item';
  if (t === 'p' && hasClass(el, 'lead')) return 'lead';
  return 'text';
};

const inserts = []; // [offset, text]
const used = new Set();
for (const m of html.matchAll(/data-cms(?:-img|-label)?="([^"]+)"/g)) used.add(m[1]);
const counters = {};
const nextKey = (base, r) => {
  for (let n = (counters[base + r] || 0) + 1; ; n++) {
    const k = `${base}.${r}${n}`;
    if (!used.has(k)) { counters[base + r] = n; used.add(k); return k; }
  }
};

const visit = (el, ctx) => {
  if (!el.tagName) return;
  if (SKIP_TAGS.has(el.tagName) || attr(el, 'aria-hidden') === 'true' || hasClass(el, 'sr-only') || hasClass(el, 'form-wrap')) return;
  const id = attr(el, 'id');
  if (id && SCRIPT_FILLED.has(id)) return;
  let c = ctx;
  if (el.tagName === 'header' && hasClass(el, 'site-header')) c = { view: 'header', section: 'nav' };
  else if (el.tagName === 'footer') c = { view: 'footer', section: 'footer' };
  else if (id && VIEWS[id]) c = { view: VIEWS[id], section: 'top' };
  else if (c && id && /^(section|div|aside|article)$/.test(el.tagName)) c = { ...c, section: camel(id) };
  else if (c && el.tagName === 'section' && !id) c = { ...c, section: hasClass(el, 'hero') ? 'top' : `section${(ctx.n = (ctx.n || 0) + 1)}` };
  else if (c && el.tagName === 'nav') c = { ...c, section: camel(attr(el, 'class') || 'nav') };
  if (!c && el.tagName === 'a' && hasClass(el, 'skip')) c = { view: 'header', section: 'nav' };
  if (!c) { kids(el).forEach((k) => visit(k, ctx)); return; }
  if (attr(el, 'data-label') !== undefined && !attr(el, 'data-cms-label')) {
    inserts.push([el.sourceCodeLocation.startTag.endOffset - 1, ` data-cms-label="${nextKey(`openCalls.${c.view}.${c.section}`, 'documentCard')}"`]);
  }

  if (el.tagName === 'img') {
    if (!attr(el, 'data-cms-img')) inserts.push([el.sourceCodeLocation.startTag.endOffset - 1, ` data-cms-img="${nextKey(`openCalls.${c.view}.${c.section}`, 'picture')}"`]);
    return;
  }
  if (directText(el)) {
    if (attr(el, 'data-cms')) return;
    const children = kids(el).filter((k) => k.tagName);
    const decorative = (k) => attr(k, 'aria-hidden') === 'true' || hasClass(k, 'sr-only') || k.tagName === 'svg';
    if (!children.every((k) => decorative(k) || INLINE.has(k.tagName))) return; // mixed blocks are left alone
    const rich = children.some((k) => !decorative(k));
    const key = nextKey(`openCalls.${c.view}.${c.section}`, role(el));
    const at = el.sourceCodeLocation.startTag.endOffset - 1;
    inserts.push([at, ` data-cms="${key}"${rich ? ' data-cms-rich' : ''}`]);
    return;
  }
  kids(el).forEach((k) => visit(k, c));
};
const walkAll = (n) => (n.tagName ? visit(n, null) : kids(n).forEach(walkAll));
walkAll(doc);

let out = html;
for (const [at, text] of inserts.sort((a, b) => b[0] - a[0])) {
  // insert before the start tag's closing '>' (or '/>')
  const at2 = out[at - 1] === '/' ? at - 1 : at;
  out = out.slice(0, at2) + text + out.slice(at2);
}
fs.writeFileSync(FILE, out);
console.log(`${inserts.length} places marked`);
