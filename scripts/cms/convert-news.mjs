// One-off: turns the hand-written News & Events page (NewsEventsPage.jsx) into the list of news items
// (src/v4/data/newsItems.js) that the page now renders and that Sanity holds. Kept for the record.
import fs from 'fs';
import { createRequire } from 'module';
// the Studio's copy of Babel's parser (studio/node_modules)
const { parse } = createRequire(new URL('../../studio/package.json', import.meta.url))('@babel/parser');

const src = fs.readFileSync(process.argv[2] || 'src/v4/pages/NewsEventsPage.jsx', 'utf8');
const ast = parse(src, { sourceType: 'module', plugins: ['jsx'] });

const attr = (el, name) => {
  const a = el.openingElement.attributes.find((x) => x.name && x.name.name === name);
  if (!a) return undefined;
  if (!a.value) return true;
  if (a.value.type === 'StringLiteral') return a.value.value;
  const e = a.value.expression;
  if (e.type === 'StringLiteral') return e.value;
  if (e.type === 'NumericLiteral') return e.value;
  return { expr: src.slice(e.start, e.end) };
};
const tag = (el) => el.openingElement.name.name;
const cls = (el) => (typeof attr(el, 'className') === 'string' ? attr(el, 'className').split(/\s+/) : []);
const kids = (el) => el.children.filter((c) => c.type === 'JSXElement');
const walk = (node, fn) => {
  if (!node || typeof node !== 'object') return;
  if (node.type === 'JSXElement') fn(node);
  for (const k of Object.keys(node)) {
    if (k === 'loc' || k === 'start' || k === 'end') continue;
    const v = node[k];
    if (Array.isArray(v)) v.forEach((x) => walk(x, fn));
    else if (v && typeof v === 'object' && v.type) walk(v, fn);
  }
};
const find = (el, pred) => {
  let out = null;
  walk(el, (n) => { if (!out && n !== el && pred(n)) out = n; });
  return out;
};
const findAll = (el, pred) => {
  const out = [];
  walk(el, (n) => { if (n !== el && pred(n)) out.push(n); });
  return out;
};
const hasCls = (c) => (n) => cls(n).includes(c);

// React's rules for text in JSX: lines are trimmed, line breaks between words become nothing / a space
const jsxText = (raw) => {
  const lines = raw.split(/\r\n|\n|\r/);
  let out = '';
  lines.forEach((line, i) => {
    let l = line.replace(/\t/g, ' ');
    if (i > 0) l = l.replace(/^[ ]+/, '');
    if (i < lines.length - 1) l = l.replace(/[ ]+$/, '');
    if (l) out += (out && i > 0 ? ' ' : '') + l;
  });
  return out.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&rsquo;/g, '’');
};

const textOf = (el) => {
  let s = '';
  for (const c of el.children) {
    if (c.type === 'JSXText') s += jsxText(c.value);
    else if (c.type === 'JSXExpressionContainer' && c.expression.type === 'StringLiteral') s += c.expression.value;
    else if (c.type === 'JSXElement' && !cls(c).includes('sr-only') && tag(c) !== 'svg') s += textOf(c);
  }
  return s;
};

let k = 0;
const key = () => `k${(k++).toString(36)}`;
// a paragraph as one Portable Text block: plain text, links (a person's profile or any other) and bold/italic
const block = (el) => {
  const markDefs = [];
  const children = [];
  const push = (text, marks) => {
    if (!text) return;
    const last = children[children.length - 1];
    if (last && JSON.stringify(last.marks) === JSON.stringify(marks)) last.text += text;
    else children.push({ _type: 'span', _key: key(), text, marks });
  };
  const go = (node, marks) => {
    for (const c of node.children) {
      if (c.type === 'JSXText') push(jsxText(c.value), marks);
      else if (c.type === 'JSXExpressionContainer' && c.expression.type === 'StringLiteral') push(c.expression.value, marks);
      else if (c.type === 'JSXElement') {
        if (cls(c).includes('sr-only') || tag(c) === 'svg') continue;
        const t = tag(c);
        if (t === 'a') {
          const d = { _key: key(), _type: 'link', href: attr(c, 'href') };
          if (cls(c).includes('ev-person')) d.person = true;
          markDefs.push(d);
          go(c, [...marks, d._key]);
        } else if (t === 'b' || t === 'strong') go(c, [...marks, 'strong']);
        else if (t === 'em' || t === 'i') go(c, [...marks, 'em']);
        else go(c, marks);
      }
    }
  };
  go(el, []);
  return { _type: 'block', _key: key(), style: 'normal', markDefs, children };
};

const imgOf = (img) => {
  if (!img) return undefined;
  const s = attr(img, 'src');
  const out = { src: typeof s === 'string' ? s : undefined, alt: attr(img, 'alt') || '' };
  const set = attr(img, 'srcSet');
  if (typeof set === 'string') {
    const parts = set.split(',').map((p) => p.trim().split(/\s+/));
    const sm = parts.find((p) => /-sm\./.test(p[0]));
    const xl = parts.find((p) => /-xl\./.test(p[0]));
    if (sm) out.sm = sm[0];
    if (xl) out.xl = xl[0];
  }
  const w = attr(img, 'width'), h = attr(img, 'height');
  if (w) out.w = +w;
  if (h) out.h = +h;
  return out;
};

const videosOf = (box) => box ? findAll(box, hasCls('ev-vid')).map((a) => {
  const img = imgOf(find(a, (n) => tag(n) === 'img'));
  const label = textOf(find(a, hasCls('ev-play')));
  return { url: attr(a, 'href'), label, src: img.src, sm: img.sm, alt: img.alt, w: img.w, h: img.h };
}) : undefined;

const cards = [];
const dialogs = {};
walk(ast, (n) => {
  if (tag(n) === 'li' && cls(n).includes('ev')) cards.push(n);
  if (tag(n) === 'dialog' && cls(n).includes('evd')) dialogs[attr(n, 'id')] = n;
});

const items = cards.map((li) => {
  const id = attr(li, 'id');
  const art = find(li, hasCls('ev-card'));
  const flag = find(art, hasCls('ev-flag'));
  const face = find(art, hasCls('ev-face'));
  const media = find(art, hasCls('ev-media'));
  const badge = find(art, hasCls('ev-badge'));
  const opens = findAll(art, hasCls('ev-open'));
  const it = {
    id,
    year: id.slice(0, 4),
    featured: cls(li).includes('ev-feature') || undefined,
    flag: flag ? textOf(flag) : undefined,
    flagUpcoming: flag && cls(flag).includes('up') ? true : undefined,
    face: face ? imgOf(face) : undefined,
    photo: media && !cls(media).includes('ev-vids') ? imgOf(find(media, (x) => tag(x) === 'img')) : undefined,
    videos: media && cls(media).includes('ev-vids') ? videosOf(media) : undefined,
    badge: badge ? imgOf(find(badge, (x) => tag(x) === 'img')) : undefined,
    meta: textOf(find(art, hasCls('ev-meta'))),
    title: textOf(find(art, (x) => tag(x) === 'h4')),
    summary: textOf(find(art, hasCls('ev-sum'))),
    photosButton: opens.some((o) => tag(o) === 'Link') || undefined,
  };
  const d = dialogs[`d-${id}`];
  if (d) {
    const pic = find(d, hasCls('evd-pic'));
    const dface = find(d, (x) => cls(x).includes('ev-face'));
    const dtitle = textOf(find(d, (x) => tag(x) === 'h2'));
    const flyer = find(d, hasCls('evd-flyer'));
    const glink = findAll(d, hasCls('evd-links')).find((p) => find(p, (x) => tag(x) === 'Link'));
    const plink = findAll(d, hasCls('evd-links')).find((p) => !find(p, (x) => tag(x) === 'Link'));
    it.detail = {
      meta: textOf(find(d, hasCls('ev-meta'))),
      title: dtitle !== it.title ? dtitle : undefined,
      summary: [block(find(d, hasCls('evd-sum')))],
      body: findAll(d, hasCls('evd-body')).map(block),
      links: findAll(d, hasCls('ev-link')).map((a) => ({ text: textOf(a), url: attr(a, 'href') })),
      galleryText: glink ? textOf(glink) : undefined,
      flyer: flyer ? true : undefined,
      flyerLinkText: plink ? textOf(plink) : undefined,
    };
    // the reading panel's own picture when it differs from the card's
    if (pic && !cls(pic).includes('evd-vids')) {
      const p = imgOf(find(pic, (x) => tag(x) === 'img'));
      if (!it.photo || it.photo.src !== p.src) it.detail.photo = p;
    }
    if (dface && !it.face) it.detail.face = imgOf(dface);
    if (pic && cls(pic).includes('evd-vids') && !it.videos) it.detail.videos = videosOf(pic);
    const db = find(d, hasCls('evd-badge'));
    if (db) {
      const b = imgOf(find(db, (x) => tag(x) === 'img'));
      if (!it.badge || it.badge.src !== b.src) it.detail.badge = b;
    }
    if (!it.detail.links.length) delete it.detail.links;
  }
  return JSON.parse(JSON.stringify(it));
});

const out = `// The News & Events items, newest first. Sanity has the same list (News & Events → News items); this one shows
// until Sanity has it, and whenever Sanity can't be reached. Made from the page as it was written
// (scripts/cms/convert-news.mjs); the reading panel's text is Portable Text, Sanity's rich text.
export const NEWS_ITEMS = ${JSON.stringify(items, null, 1)};
`;
fs.writeFileSync(process.argv[3] || 'src/v4/data/newsItems.js', out);
console.log(items.length, 'items;', Object.keys(dialogs).length, 'reading panels');
