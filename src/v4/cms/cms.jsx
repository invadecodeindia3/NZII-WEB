/**
 * Content from Sanity (project bz23ff6t, dataset production) for the V4 site.
 *
 * Every word and picture on the site is written in the code as it is today and is also a field in Sanity Studio:
 *   t('home.hero.line1', 'What will it take')      text: Home page → Hero → Line 1
 *   img('home.why.photo', '/assets/photos/…jpg')    picture: Home page → Why NZII exists → Photo
 *   list('people.researchers', RESEARCHERS)         a list (people, news, publications, …)
 * The first part of a key names the Sanity document (one per page, `page-<name>`), the rest is the path inside it.
 * When Sanity has a value it is shown; when a field is empty, or Sanity can't be reached, the text in the code is.
 *
 * `npm run cms:extract` reads these calls and writes the Studio's fields and the starting content
 * (studio/schemaTypes/v4/generated.js and scripts/cms/seed-text.json), so keys and labels follow the site.
 *
 * Content is fetched once per visit from Sanity's CDN and kept in localStorage (see CmsProvider).
 */
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export const PROJECT_ID = 'bz23ff6t';
export const DATASET = 'production';
const API = `https://${PROJECT_ID}.apicdn.sanity.io/v2023-05-03/data/query/${DATASET}`;
const CACHE_KEY = 'nzii-cms-v1';

// every document the site reads: the pages and the lists, all singletons
const QUERY = '*[string::startsWith(_id, "page-") || string::startsWith(_id, "list-")]';

const readCache = () => {
  try {
    const c = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
    return c && typeof c === 'object' ? c : null;
  } catch {
    return null;
  }
};

const byId = (docs) => {
  const out = {};
  for (const d of docs || []) if (d && d._id && !d._id.startsWith('drafts.')) out[d._id] = d;
  return out;
};

const CmsContext = createContext({ docs: {}, version: 0 });

// On a first visit the site waits this long for Sanity before showing the content in the code.
const FIRST_WAIT_MS = 1500;

/**
 * Loads the content once per visit. A returning visitor sees the last content at once (localStorage) and,
 * if it has changed in Sanity since, the new content a moment later. A first visit waits for Sanity, up to
 * FIRST_WAIT_MS, so the page doesn't change in front of the reader.
 * `version` goes up each time the content changes after the page is drawn; App draws the page again then, so
 * the pages' animations and folding see the new text and pictures.
 */
export const CmsProvider = ({ children }) => {
  const [state, setState] = useState(() => {
    const cached = readCache();
    return { docs: cached || {}, ready: !!cached, version: 0 };
  });
  useEffect(() => {
    let live = true;
    const ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const giveUp = setTimeout(() => live && setState((s) => (s.ready ? s : { ...s, ready: true })), FIRST_WAIT_MS);
    fetch(`${API}?query=${encodeURIComponent(QUERY)}`, { signal: ctl && ctl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((j) => {
        if (!live || !Array.isArray(j.result)) return;
        const next = byId(j.result);
        const text = JSON.stringify(next);
        try { localStorage.setItem(CACHE_KEY, text); } catch { /* storage full or off */ }
        setState((s) => {
          if (JSON.stringify(s.docs) === text) return s.ready ? s : { ...s, ready: true };
          return { docs: next, ready: true, version: s.ready ? s.version + 1 : s.version };
        });
      })
      .catch(() => { /* Sanity unreachable: the site keeps the content in the code */ })
      .finally(() => { if (live) setState((s) => (s.ready ? s : { ...s, ready: true })); });
    return () => { live = false; clearTimeout(giveUp); if (ctl) ctl.abort(); };
  }, []);
  const value = useMemo(() => ({ docs: state.docs, version: state.version }), [state.docs, state.version]);
  if (!state.ready) return null;
  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
};

// how many times the content has changed while the page was open (App keys the page on it)
export const useCmsVersion = () => useContext(CmsContext).version;

// 'home.hero.line1' → document 'page-home', path ['hero', 'line1']
const lookup = (docs, key, prefix = 'page') => {
  const [doc, ...path] = key.split('.');
  let v = docs[`${prefix}-${doc}`];
  for (const p of path) {
    if (v == null) return undefined;
    v = v[p];
  }
  return v;
};

// ---------- pictures ----------
// A picture in Sanity is { asset: { _ref: 'image-<hash>-<w>x<h>-<ext>' }, alt, hotspot, local, seed }.
// `local` is the file the site already has and `seed` the asset it was uploaded as: while the picture in Sanity is
// still that one, the site keeps using its own file (with its smaller versions); a replaced picture comes from Sanity.
export const sanityImageUrl = (ref, width) => {
  const m = /^image-([a-f0-9]+)-(\d+x\d+)-(\w+)$/.exec(ref || '');
  if (!m) return null;
  const base = `https://cdn.sanity.io/images/${PROJECT_ID}/${DATASET}/${m[1]}-${m[2]}.${m[3]}`;
  if (m[3] === 'svg') return base;
  return `${base}?auto=format&fit=max${width ? `&w=${width}` : ''}`;
};

// a file (PDF) in Sanity: { asset: { _ref: 'file-<hash>-pdf' }, local, seed }, like a picture
export const sanityFileUrl = (ref) => {
  const m = /^file-([a-f0-9]+)-(\w+)$/.exec(ref || '');
  return m ? `https://cdn.sanity.io/files/${PROJECT_ID}/${DATASET}/${m[1]}.${m[2]}` : null;
};
export const resolveFile = (v, fallback) => {
  if (typeof v === 'string' && v) return v;
  if (!v || typeof v !== 'object' || !v.asset || !v.asset._ref) return fallback;
  if (v.local && v.seed === v.asset._ref) return v.local;
  return sanityFileUrl(v.asset._ref) || fallback;
};

export const imageSize = (ref) => {
  const m = /-(\d+)x(\d+)-\w+$/.exec(ref || '');
  return m ? { w: +m[1], h: +m[2] } : null;
};

// What to show for a picture value: { src, sm, w, h, alt, position } or null to keep the code's own
export const resolveImage = (v) => {
  if (!v || typeof v !== 'object' || !v.asset || !v.asset._ref) return null;
  const ref = v.asset._ref;
  const own = v.local && v.seed && v.seed === ref;
  const size = imageSize(ref);
  return {
    src: own ? v.local : sanityImageUrl(ref, 1600),
    sm: own ? v.localSm || null : sanityImageUrl(ref, 600),
    xl: own ? v.localXl || null : null,
    w: size && size.w,
    h: size && size.h,
    alt: typeof v.alt === 'string' && v.alt.trim() ? v.alt : null,
    position: v.hotspot && !own ? `${Math.round(v.hotspot.x * 100)}% ${Math.round(v.hotspot.y * 100)}%` : null,
    changed: !own,
  };
};

// a picture from a list: a Sanity picture ({ asset, alt, … }) or the code's own ({ src, sm, xl, alt, w, h })
export const picture = (v) => {
  if (!v || typeof v !== 'object') return null;
  if (v.asset) return resolveImage(v);
  return v.src ? { ...v, changed: false } : null;
};

// srcSet for a picture: the site's own two sizes, or Sanity's 600 and 1600 pixel versions
export const srcSetOf = (p, smW = 360, bigW = 720) => {
  if (!p || !p.sm) return undefined;
  return p.changed ? `${p.sm} 600w, ${p.src} 1600w` : `${p.sm} ${smW}w, ${p.src} ${bigW}w`;
};

// A picture inside a list item: the code's lists hold a file path, Sanity's hold a picture value.
// Returns { src, sm, w, h, position, alt } (sm, w, h, position only when known) or null.
export const pic = (v, fallback) => {
  if (typeof v === 'string' && v) return { src: v };
  const r = resolveImage(v);
  if (r) return r;
  return fallback ? { src: fallback } : null;
};

// A link inside the site, as Sanity keeps it ('/news-events#…', no '/v4'), to the address the site uses:
// '/v4/news-events#…' here and '/news-events#…' on the IIT Delhi build (where the build turns '/v4/' into '/').
// Web addresses, mail and phone links are left as they are.
const ROOT = '/v4/';
export const siteLink = (p) => {
  if (typeof p !== 'string' || !p || /^(https?:|mailto:|tel:|\/\/)/.test(p)) return p;
  const clean = p.replace(/^\/v4(?=\/|$|#|\?)/, '').replace(/^\//, '');
  return ROOT + clean;
};

const filled = (v) => (typeof v === 'string' ? v.trim() !== '' : v != null);

// ---------- hooks ----------
export const useCms = () => {
  const { docs } = useContext(CmsContext);
  return useMemo(() => {
    const t = (key, fallback) => {
      const v = lookup(docs, key);
      return typeof v === 'string' && v.trim() !== '' ? v : fallback;
    };
    // a link or address: same as text, kept apart so the Studio shows it as a link field
    const url = t;
    // picture: returns { src, sm?, alt, … }; `sm` is a smaller version for srcSet when the picture came from Sanity
    const img = (key, src, alt) => {
      const r = resolveImage(lookup(docs, key));
      const altText = (r && r.alt) || alt;
      if (!r || !r.changed) return { src, alt: altText, changed: false };
      return { ...r, alt: altText };
    };
    // a list: Sanity's when it has at least one item, otherwise the code's
    // (a list inside a page, 'who.principles.items', is in that page's document; a shared one, 'people.pis', in 'list-people')
    const list = (key, fallback) => {
      const inPage = lookup(docs, key);
      const v = Array.isArray(inPage) ? inPage : lookup(docs, key, 'list');
      return Array.isArray(v) && v.length ? v : fallback;
    };
    // a file to download (PDF): Sanity's when one is uploaded, otherwise the site's own
    const file = (key, fallback) => resolveFile(lookup(docs, key), fallback);
    // a colour (#rrggbb), kept apart so the Studio shows a colour picker
    const colour = t;
    const has = (key) => filled(lookup(docs, key));
    return { t, url, img, file, list, colour, has, docs };
  }, [docs]);
};

/**
 * A picture with its own field in Sanity: <Pic k="home.why.photo" src="/assets/…jpg" sm="/assets/…-sm.jpg" alt="…" />.
 * `sm` (and `widths`, the two sizes as [small, large]) give the srcSet; any other attribute goes to the <img>.
 */
export const Pic = ({ k, src, sm, widths = [360, 720], alt = '', style, width, height, ...rest }) => {
  const { img } = useCms();
  const p = img(k, src, alt);
  if (!p.changed) {
    return <img src={src} srcSet={sm ? `${sm} ${widths[0]}w, ${src} ${widths[1]}w` : undefined} alt={p.alt} style={style} width={width} height={height} {...rest} />;
  }
  return (
    <img src={p.src} srcSet={srcSetOf(p)} alt={p.alt || ''} width={p.w || width} height={p.h || height}
      style={p.position ? { ...style, objectPosition: p.position } : style} {...rest} />
  );
};
