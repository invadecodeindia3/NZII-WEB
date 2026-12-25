/**
 * Sanity's rich text (Portable Text) as the site's paragraphs. Each block becomes one <p> with `className`;
 * bold and italic marks, and links: a person's profile link keeps the site's style for names (`person`),
 * a link to another website opens in a new tab, a link inside the site stays in the site.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { siteLink } from './cms';

const external = (href) => /^(https?:)?\/\//.test(href || '');

const Span = ({ span, defs }) => {
  let node = span.text;
  for (const m of span.marks || []) {
    if (m === 'strong') node = <b>{node}</b>;
    else if (m === 'em') node = <em>{node}</em>;
    else {
      const d = defs[m];
      if (!d || !d.href) continue;
      if (/^mailto:|^tel:/.test(d.href)) node = <a href={d.href}>{node}</a>;
      else if (!external(d.href) && !/\.(pdf|docx?|xlsx?)$/i.test(d.href)) node = <Link to={siteLink(d.href)}>{node}</Link>;
      else {
        node = (
          <a className={d.person ? 'ev-person' : undefined} href={d.href} target="_blank" rel="noopener">
            {node}<span className="sr-only">{d.person ? ' (Google Scholar, opens in a new tab)' : ' (opens in a new tab)'}</span>
          </a>
        );
      }
    }
  }
  return node;
};

// the text of rich text, for places that need it plain (search, page titles)
export const plainText = (blocks) =>
  (Array.isArray(blocks) ? blocks : []).map((b) => (b.children || []).map((c) => c.text || '').join('')).join('\n\n');

export const RichText = ({ value, className }) => {
  if (typeof value === 'string') return value ? <p className={className}>{value}</p> : null;
  if (!Array.isArray(value)) return null;
  return value.filter((b) => b && b._type === 'block').map((b, i) => {
    const defs = Object.fromEntries((b.markDefs || []).map((d) => [d._key, d]));
    return (
      <p key={b._key || i} className={className}>
        {(b.children || []).map((c, j) => <React.Fragment key={c._key || j}><Span span={c} defs={defs} /></React.Fragment>)}
      </p>
    );
  });
};
