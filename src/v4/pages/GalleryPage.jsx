/**
 * V4 'Gallery': photos and videos from NZII events, grouped by event (../data/gallery.js).
 * A photo opens full size; arrow keys move between photos of the whole gallery, Escape closes.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { usePageTitle, usePrototypeBehaviours } from '../hooks/usePrototypeBehaviours';
import { useDraftMotion } from '../hooks/pageMotions';
import { goToAnchor } from '../utils/dom';
import { GALLERY } from '../data/gallery';
import { GALLERY_FOCUS, GALLERY_WHOLE } from '../data/galleryFocus';
import '../styles/draft.css';
import '../styles/gallery.css';

// events with many photos show the first few until 'Show all' is pressed
const FIRST = 8;

const Play = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>;

export const GalleryPage = () => {
  const root = useRef(null);
  const dlg = useRef(null);
  usePrototypeBehaviours(root);
  useDraftMotion(root);
  usePageTitle('Gallery | Net Zero India Initiative');
  const { hash, key } = useLocation();
  const photos = useMemo(() => GALLERY.flatMap((g) => g.items.filter((it) => !it.video).map((it) => ({ ...it, event: g }))), []);
  const [at, setAt] = useState(-1);
  const [open, setOpen] = useState({});
  const nPhotos = GALLERY.reduce((n, g) => n + g.items.filter((i) => !i.video).length, 0);
  const nVideos = GALLERY.reduce((n, g) => n + g.items.filter((i) => i.video).length, 0);

  useEffect(() => {
    if (!hash) return undefined;
    const t = setTimeout(() => goToAnchor(decodeURIComponent(hash.slice(1)), { block: 'start' }), 60);
    return () => clearTimeout(t);
  }, [hash, key]);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (at >= 0 && !d.open) d.showModal();
    if (at < 0 && d.open) d.close();
  }, [at]);

  const step = (n) => setAt((i) => (i + n + photos.length) % photos.length);
  const cur = at >= 0 ? photos[at] : null;

  return (
    <main id="content" ref={root}>
      <div className="container page">
        <section className="hero" id="overview">
          <div className="hero-text">
            <h1>Gallery</h1>
            <hr className="rule" />
            <p className="lead">Photographs and videos from NZII workshops, conferences and events.</p>
            <p className="gal-count">{nPhotos} photos · {nVideos} videos · {GALLERY.length} events</p>
          </div>
        </section>

        <nav className="gal-index" aria-label="Events in the gallery">
          {GALLERY.map((g) => (
            <a key={g.id} href={`#${g.id}`} onClick={(e) => { e.preventDefault(); goToAnchor(g.id, { block: 'start' }); history.replaceState(null, '', `#${g.id}`); }}>
              {g.title}<span>{g.meta.split(' · ')[0].replace(/^\d+ /, '')}</span>
            </a>
          ))}
        </nav>

        {GALLERY.map((g, gi) => {
          const long = g.items.length > FIRST + 1;
          const all = !long || open[g.id];
          const shown = all ? g.items : g.items.slice(0, FIRST);
          return (
          <section key={g.id} id={g.id} className="gal-event" style={{ '--gc': ['#2b9d8f', '#e76f51', '#a7c957', '#f28482'][gi % 4] }} aria-labelledby={`${g.id}-h`}>
            <header className="gal-head">
              <div>
                <p className="gal-meta">{g.meta}</p>
                <h2 id={`${g.id}-h`}>{g.title}</h2>
              </div>
              {g.news && <Link className="gal-news" to={`/v4/news-events#${g.news}`}>Read the news <span aria-hidden="true">→</span></Link>}
            </header>
            <ul className={`gal-grid n-${Math.min(shown.length, 4)}${shown.length >= 4 && (shown.length + 3) % 4 === 0 ? ' lead' : ''}`}>
              {shown.map((it) => (
                <li key={it.src}>
                  {it.video ? (
                    <a className="gal-tile is-video" href={it.video} target="_blank" rel="noopener">
                      <img src={it.sm} width={it.w} height={it.h} alt={it.alt} loading="lazy" style={GALLERY_FOCUS[it.src] ? { objectPosition: GALLERY_FOCUS[it.src] } : undefined} />
                      <span className="gal-play"><span className="gal-play-ic"><Play /></span>{it.label}<span className="sr-only"> (opens YouTube in a new tab)</span></span>
                    </a>
                  ) : (
                    <button type="button" className="gal-tile" onClick={() => setAt(photos.findIndex((p) => p.src === it.src))} aria-label={`Open photo: ${it.alt}`}>
                      <img src={it.sm} width={it.w} height={it.h} alt="" loading="lazy" className={GALLERY_WHOLE.has(it.src) ? 'whole' : undefined} style={GALLERY_FOCUS[it.src] ? { objectPosition: GALLERY_FOCUS[it.src] } : undefined} />
                    </button>
                  )}
                </li>
              ))}
            </ul>
            {long && (
              <button
                type="button"
                className="gal-all"
                aria-expanded={!!open[g.id]}
                onClick={(e) => {
                  const closing = !!open[g.id];
                  setOpen((o) => ({ ...o, [g.id]: !closing }));
                  // after folding a long event away, bring its heading back into view so the reader is not lost
                  if (closing) {
                    const sec = e.currentTarget.closest('section');
                    requestAnimationFrame(() => { if (sec && sec.getBoundingClientRect().top < 0) goToAnchor(g.id, { block: 'start' }); });
                  }
                }}
              >
                {open[g.id] ? <>Show fewer photos <span aria-hidden="true">↑</span></> : <>Show all {g.items.length} photos <span aria-hidden="true">↓</span></>}
              </button>
            )}
          </section>
          );
        })}

        <p className="gal-more">More photographs and videos will be added as NZII shares them.</p>
      </div>

      <dialog ref={dlg} className="gal-lb" aria-label="Photo" onClose={() => setAt(-1)} onClick={(e) => { if (e.target === e.currentTarget) setAt(-1); }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}>
        {cur && (
          <figure className="gal-lb-in">
            <img key={cur.src} src={cur.src} width={cur.w} height={cur.h} alt={cur.alt} />
            <figcaption>
              <span><b>{cur.event.title}</b> · {cur.event.meta}</span>
              <span className="gal-lb-n">{at + 1} / {photos.length}</span>
            </figcaption>
            <button type="button" className="gal-lb-x" aria-label="Close" onClick={() => setAt(-1)}>×</button>
            <button type="button" className="gal-lb-p" aria-label="Previous photo" onClick={() => step(-1)}>‹</button>
            <button type="button" className="gal-lb-nx" aria-label="Next photo" onClick={() => step(1)}>›</button>
          </figure>
        )}
      </dialog>
    </main>
  );
};
