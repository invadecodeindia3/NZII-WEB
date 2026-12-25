/**
 * V4 'Gallery': photos and videos from NZII events, grouped by event (../data/gallery.js).
 * A photo opens full size; arrow keys move between photos of the whole gallery, Escape closes.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { usePageTitle, usePrototypeBehaviours } from '../hooks/usePrototypeBehaviours';
import { useDraftMotion } from '../hooks/pageMotions';
import { goToAnchor } from '../utils/dom';
import { useCms } from '../cms/cms';
import { useGallery } from '../cms/lists';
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
  const { t } = useCms();
  const GALLERY = useGallery();
  usePageTitle(t('gallery.page.browserTitle', 'Gallery | Net Zero India Initiative'));
  const { hash, key } = useLocation();
  const photos = useMemo(() => GALLERY.flatMap((g) => g.items.filter((it) => !it.video).map((it) => ({ ...it, event: g }))), [GALLERY]);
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
            <h1>{t('gallery.hero.title', 'Gallery')}</h1>
            <hr className="rule" />
            <p className="lead">{t('gallery.hero.lead', 'Photographs and videos from NZII workshops, conferences and events.')}</p>
            <p className="gal-count">{nPhotos} {t('gallery.labels.photos', 'photos')} · {nVideos} {t('gallery.labels.videos', 'videos')} · {GALLERY.length} {t('gallery.labels.events', 'events')}</p>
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
              {g.news && <Link className="gal-news" to={`/v4/news-events#${g.news}`}>{t('gallery.labels.readNews', 'Read the news')} <span aria-hidden="true">→</span></Link>}
            </header>
            <ul className={`gal-grid n-${Math.min(shown.length, 4)}${shown.length >= 4 && (shown.length + 3) % 4 === 0 ? ' lead' : ''}`}>
              {shown.map((it) => (
                <li key={it.src + (it.video || '')}>
                  {it.video ? (
                    <a className="gal-tile is-video" href={it.video} target="_blank" rel="noopener">
                      <img src={it.sm} width={it.w} height={it.h} alt={it.alt} loading="lazy" style={it.focus ? { objectPosition: it.focus } : undefined} />
                      <span className="gal-play"><span className="gal-play-ic"><Play /></span>{it.label}<span className="sr-only"> (opens YouTube in a new tab)</span></span>
                    </a>
                  ) : (
                    <button type="button" className="gal-tile" onClick={() => setAt(photos.findIndex((p) => p.src === it.src))} aria-label={`${t('gallery.labels.openPhoto', 'Open photo:')} ${it.alt}`}>
                      <img src={it.sm} width={it.w} height={it.h} alt="" loading="lazy" className={it.whole ? 'whole' : undefined} style={it.focus ? { objectPosition: it.focus } : undefined} />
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
                {open[g.id] ? <>{t('gallery.labels.showFewer', 'Show fewer photos')} <span aria-hidden="true">↑</span></> : <>{t('gallery.labels.showAll', 'Show all')} {g.items.length} {t('gallery.labels.photos', 'photos')} <span aria-hidden="true">↓</span></>}
              </button>
            )}
          </section>
          );
        })}

        <p className="gal-more">{t('gallery.labels.more', 'More photographs and videos will be added as NZII shares them.')}</p>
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
            <button type="button" className="gal-lb-p" aria-label={t('gallery.labels.previous', 'Previous photo')} onClick={() => step(-1)}>‹</button>
            <button type="button" className="gal-lb-nx" aria-label={t('gallery.labels.next', 'Next photo')} onClick={() => step(1)}>›</button>
          </figure>
        )}
      </dialog>
    </main>
  );
};
