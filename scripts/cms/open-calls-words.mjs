/**
 * The Open Calls microsite's own words, read from public/open-calls/index.html for `npm run cms:extract`:
 *  - each element marked data-cms="openCalls.…" (plain text) or data-cms-rich (text with links and formatting,
 *    kept in Sanity as rich text) and each picture marked data-cms-img;
 *  - the labels its script writes, W('openCalls.labels.…', 'Default text');
 *  - the FAQs (the FAQS list in its script).
 * The page reads the same keys back from Sanity (public/open-calls/cms.js).
 */
import path from 'path';
import vm from 'vm';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const { parse, parseFragment } = createRequire(path.join(ROOT, 'studio/package.json'))('parse5');

const attr = (el, n) => (el.attrs || []).find((a) => a.name === n)?.value;
const hasClass = (el, c) => (attr(el, 'class') || '').split(/\s+/).includes(c);
const kids = (el) => el.childNodes || [];
const decorative = (k) => k.tagName && (attr(k, 'aria-hidden') === 'true' || hasClass(k, 'sr-only') || k.tagName === 'svg');

let n = 0;
const key = () => `w${(n++).toString(36)}`;

// rich text: one block; marks: strong, em, teal (the teal part of a heading), nowrap (a name kept on one line); links
export const toBlock = (el) => {
  const markDefs = [];
  const children = [];
  const push = (text, marks) => {
    if (!text) return;
    const last = children[children.length - 1];
    if (last && last.marks.join() === marks.join()) last.text += text;
    else children.push({ _type: 'span', _key: key(), text, marks });
  };
  const go = (node, marks) => {
    for (const c of kids(node)) {
      if (c.nodeName === '#text') push(c.value.replace(/[ \t\n\r]+/g, ' '), marks);
      else if (!c.tagName || decorative(c)) continue;
      else if (c.tagName === 'br') push('\n', marks);
      else if (c.tagName === 'a') {
        const d = { _key: key(), _type: 'link', href: attr(c, 'href') };
        if (attr(c, 'target') === '_blank') d.newTab = true;
        markDefs.push(d);
        go(c, [...marks, d._key]);
      } else if (c.tagName === 'b' || c.tagName === 'strong') go(c, [...marks, 'strong']);
      else if (c.tagName === 'em' || c.tagName === 'i') go(c, [...marks, 'em']);
      else if (hasClass(c, 'teal')) go(c, [...marks, 'teal']);
      else if (hasClass(c, 'nb')) go(c, [...marks, 'nowrap']);
      else go(c, marks);
    }
  };
  go(el, []);
  if (children.length) {
    children[0].text = children[0].text.replace(/^[ \t\n\r]+/, '');
    const last = children[children.length - 1];
    last.text = last.text.replace(/[ \t\n\r]+$/, '');
  }
  return { _type: 'block', _key: key(), style: 'normal', markDefs, children: children.filter((c) => c.text) };
};
const plain = (el) => kids(el).map((c) => (c.nodeName === '#text' ? c.value : '')).join('').replace(/[ \t\n\r]+/g, ' ').replace(/^ | $/g, '');

// a field's title in the Studio: what it is, and the start of what it says today
const ROLES = { title: 'Title', heading: 'Heading', subheading: 'Subheading', button: 'Button', link: 'Link', label: 'Label', item: 'List item', lead: 'Introduction', text: 'Text' };
const label = (k, text) => {
  const r = /\.([a-z]+)\d+$/.exec(k);
  const words = String(text).replace(/\s+/g, ' ').trim().split(' ');
  const start = words.slice(0, 8).join(' ') + (words.length > 8 ? '…' : '');
  return `${(r && ROLES[r[1]]) || 'Text'}: “${start}”`;
};

export const readWords = (html, extraScripts = '') => {
  const out = [];
  const visit = (el) => {
    if (el.tagName) {
      const k = attr(el, 'data-cms');
      const ki = attr(el, 'data-cms-img');
      if (k) {
        const rich = attr(el, 'data-cms-rich') !== undefined;
        const value = rich ? [toBlock(el)] : plain(el);
        const text = rich ? value[0].children.map((c) => c.text).join('') : value;
        out.push({ key: k, rich, value, label: label(k, text) });
      }
      const kl = attr(el, 'data-cms-label');
      if (kl) out.push({ key: kl, value: attr(el, 'data-label'), label: `Document card: “${attr(el, 'data-label')}”` });
      if (ki) out.push({ key: ki, image: true, value: attr(el, 'src'), alt: attr(el, 'alt') || '', label: `Picture: ${attr(el, 'alt') || attr(el, 'src').split('/').pop()}` });
    }
    kids(el).forEach(visit);
    if (el.content) kids(el.content).forEach(visit);
  };
  visit(parse(html));

  // labels the script writes: W('openCalls.labels.x', 'Default')
  for (const m of (html + '\n' + extraScripts).matchAll(/\bW\('(openCalls\.[\w.]+)',\s*'((?:[^'\\]|\\.)*)'\)/g)) {
    if (!out.some((w) => w.key === m[1])) out.push({ key: m[1], value: vm.runInNewContext(`'${m[2]}'`) });
  }

  // the FAQs: groups of questions; an answer is one or more paragraphs, with the EOI form linked where it is named
  const faqSrc = /var FAQS = (?:window\.NZII_OC_FAQS \|\| )?(\[[\s\S]*?\n\]);/.exec(html);
  if (faqSrc) {
    const FAQS = vm.runInNewContext(faqSrc[1], {
      EOIF: (label) => `<a class="link" href="#apply">${label}</a>`,
      DECISION: null,
      longDate: (s) => s,
    });
    const groups = FAQS.map(([title, qs]) => ({
      title,
      questions: qs.map(([q, ...parts]) => {
        const html1 = parts.join(' ').replace('a date to be confirmed', '{shortlisting date}');
        return { question: q, answer: [toBlock(parseFragment(`<p>${html1}</p>`).childNodes[0])] };
      }),
    }));
    out.push({ key: 'openCalls.faqs.groups', list: true, value: groups });
  }
  return out;
};
