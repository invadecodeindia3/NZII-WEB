/**
 * V4 'News & Events' page.
 * Markup converted from the NZII Version 2 prototype (NZII_News_Events_Page.html); styles in ../styles/news-events.css.
 * The items are a list (../data/newsItems.js, and the same list in Sanity: News & Events → News items), newest first,
 * grouped by year. Each item is a card on the timeline and, when it has more to say, a reading panel ("Read more").
 */
import React, { useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { usePageTitle, usePrototypeBehaviours } from '../hooks/usePrototypeBehaviours';
import { useEventDialogs, useOpenFromHash, useYearFolding } from '../hooks/useNewsEvents';
import { useNewsMotion } from '../hooks/pageMotions';
import { NewsRail } from '../components/NewsRail';
import { Highlights } from '../components/Highlights';
import { picture, useCms } from '../cms/cms';
import { useGallery, useNews, useUpcoming } from '../cms/lists';
import { RichText } from '../cms/RichText';
import '../styles/news-events.css';
import '../styles/news-extras.css';

const Arrow = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
const Out = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>;
const Play = () => <span className="ev-play-ic" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></span>;

// an event photograph: the site's three sizes (500, 1000, 1600) or Sanity's (600, 1600)
const photoSet = (p) => {
  if (!p) return undefined;
  if (p.changed) return p.sm ? `${p.sm} 600w, ${p.src} 1600w` : undefined;
  return [p.sm && `${p.sm} 500w`, `${p.src} 1000w`, p.xl && `${p.xl} 1600w`].filter(Boolean).join(', ');
};
const posOf = (p) => (p && p.position ? { objectPosition: p.position } : undefined);

const Videos = ({ videos, sizes }) =>
  videos.map((v) => {
    const p = picture(v.image) || picture(v);
    return (
      <a key={v.url} className="ev-vid" href={v.url} target="_blank" rel="noopener">
        {p && <img src={p.src} srcSet={p.sm ? (p.changed ? `${p.sm} 600w, ${p.src} 1600w` : `${p.sm} 450w, ${p.src} 900w`) : undefined} sizes={sizes} width={p.w || 900} height={p.h || 900} alt={p.alt || ''} style={posOf(p)} loading="lazy" />}
        <span className="ev-play"><Play />{v.label}<span className="sr-only"> (opens in a new tab)</span></span>
      </a>
    );
  });

const Card = ({ it, t, galleryFor }) => {
  const face = picture(it.face);
  const photo = picture(it.photo);
  const badge = picture(it.badge);
  const videos = Array.isArray(it.videos) && it.videos.length ? it.videos : null;
  const meta = <p className="ev-meta">{it.meta}</p>;
  const title = <h4>{it.title}</h4>;
  const gallery = galleryFor(it.id);
  const readMore = it.detail && <button type="button" className="ev-open" data-dialog={`d-${it.id}`} aria-haspopup="dialog">{t('news.labels.readMore', 'Read more')} <Arrow /></button>;
  return (
    <li className={`ev${it.featured ? ' ev-feature' : ''}`} id={it.id}>
      <span className="ev-node" aria-hidden="true"></span>
      <article className={`card ev-card${photo || videos ? ' has-media' : ''}${badge && !(photo || videos) ? ' has-badge' : ''}`}>
        {photo && <figure className="ev-media"><img src={photo.src} srcSet={photoSet(photo)} sizes="(max-width:999px) 92vw, 34vw" width={photo.w || 1000} height={photo.h || 667} alt={photo.alt || ''} style={posOf(photo)} loading="lazy" /><svg className="cluster" data-cluster viewBox="0 0 120 90" aria-hidden="true"></svg></figure>}
        {videos && <div className="ev-media ev-vids"><Videos videos={videos} sizes="(max-width:999px) 46vw, 17vw" /></div>}
        <div className="ev-txt">
          {badge && <span className="ev-badge"><img src={badge.src} alt={badge.alt || ''} loading="lazy" /></span>}
          {it.flag && <span className={`ev-flag${it.flagUpcoming ? ' up' : ''}`}>{it.flag}</span>}
          {face ? <div className="ev-who"><img className="ev-face" src={face.src} alt={face.alt || ''} width="900" height="900" style={posOf(face)} loading="lazy" /><div>{meta}{title}</div></div> : <>{meta}{title}</>}
          <p className="ev-sum">{it.summary}</p>
          {it.photosButton && gallery ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {readMore}
              <Link className="ev-open" to={`/v4/gallery#${gallery}`}>{t('news.labels.seePhotos', 'See the photos')} <Arrow /></Link>
            </div>
          ) : readMore}
        </div>
      </article>
    </li>
  );
};

const Panel = ({ it, t, upcoming, galleryFor }) => {
  const d = it.detail;
  const face = picture(d.face || it.face);
  const photo = picture(d.photo || it.photo);
  const badge = picture(d.badge || it.badge);
  const videos = (Array.isArray(d.videos) && d.videos.length && d.videos) || (Array.isArray(it.videos) && it.videos.length && it.videos) || null;
  const gallery = galleryFor(it.id);
  const meta = <p className="ev-meta">{d.meta || it.meta}</p>;
  const title = <h2 id={`dt-${it.id}`}>{d.title || it.title}</h2>;
  return (
    <dialog className="evd" id={`d-${it.id}`} aria-labelledby={`dt-${it.id}`} closedby="any">
      <div className="evd-in">
        <button type="button" className="evd-x" aria-label={t('news.labels.close', 'Close')}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
        {photo && <figure className="evd-pic"><img src={photo.src} srcSet={photoSet(photo)} sizes="(max-width:820px) 100vw, 760px" width={photo.w || 1000} height={photo.h || 667} alt={photo.alt || ''} style={posOf(photo)} loading="lazy" /></figure>}
        {videos && <div className="evd-pic evd-vids"><Videos videos={videos} sizes="(max-width:820px) 50vw, 380px" /></div>}
        <div className="evd-txt">
          {badge && <span className="ev-badge evd-badge"><img src={badge.src} alt={badge.alt || ''} /></span>}
          {face ? <div className="evd-who"><img className="ev-face" src={face.src} alt={face.alt || ''} width="900" height="900" style={posOf(face)} /><div>{meta}{title}</div></div> : <>{meta}{title}</>}
          <RichText value={d.summary} className="evd-sum" />
          <RichText value={d.body} className="evd-body" />
          {d.flyer && upcoming && (
            <>
              <a className="evd-flyer" href={upcoming.pdf} target="_blank" rel="noopener"><img src={upcoming.flyer} width={upcoming.flyerW} height={upcoming.flyerH} loading="lazy" alt={upcoming.flyerAlt} /><span className="sr-only"> (opens the flyer as a PDF in a new tab)</span></a>
              <p className="evd-links"><a href={upcoming.pdf} target="_blank" rel="noopener">{d.flyerLinkText || 'Flyer (PDF)'}<span className="sr-only"> (opens in a new tab)</span></a></p>
            </>
          )}
          {Array.isArray(d.links) && d.links.length > 0 && (
            <p className="ev-links">
              {d.links.map((l) => <a key={l.url} className="ev-link" href={l.url} target="_blank" rel="noopener">{l.text} <Out /><span className="sr-only"> (opens in a new tab)</span></a>)}
            </p>
          )}
          {d.galleryText && gallery && <p className="evd-links"><Link to={`/v4/gallery#${gallery}`}>{d.galleryText}</Link></p>}
        </div>
      </div>
    </dialog>
  );
};

// The page is drawn again from the start when its list changes (an edit in Sanity), so the timeline's year folding,
// the rail and the motion pick up the new items.
export const NewsEventsPage = () => {
  const items = useNews();
  const sig = useMemo(() => items.map((i) => i.id).join('|'), [items]);
  return <NewsEvents key={sig} items={items} />;
};

const NewsEvents = ({ items }) => {
  const root = useRef(null);
  const { t } = useCms();
  const upcoming = useUpcoming();
  const gallery = useGallery();
  // the gallery's event for a news item, if it has photos
  const galleryFor = (id) => (gallery.find((g) => g.news === id) || {}).id;
  usePrototypeBehaviours(root);
  usePageTitle(t('news.page.browserTitle', 'News & Events | Net Zero India Initiative'));
  useEventDialogs(root);
  useOpenFromHash();
  useYearFolding(root);
  useNewsMotion(root);

  // years, newest first, each with its items in the list's order
  const years = [];
  for (const it of items) {
    const y = String(it.year || it.id.slice(0, 4));
    let g = years.find((x) => x.year === y);
    if (!g) years.push((g = { year: y, items: [] }));
    g.items.push(it);
  }
  years.sort((a, b) => b.year.localeCompare(a.year));

  return (
    <>
      <main id="content" ref={root}>
        <div className="container page">
          <section className="hero" id="overview">
            <div className="hero-text">
              <h1>{t('news.hero.title', 'News &')} <span className="teal">{t('news.hero.titleTeal', 'Events')}</span></h1>
              <hr className="rule" />
            </div>
          </section>
          <Highlights />
          <section className="ev-sec" aria-labelledby="h-events">
            <h2 id="h-events" className="sr-only">{t('news.events.title', 'Events')}</h2>
            <NewsRail rootRef={root} />
            <div className="ev-time">
              {years.map((g) => (
                <section key={g.year} className="ev-year" aria-labelledby={`y-${g.year}`}>
                  <h3 className="ev-y" id={`y-${g.year}`}>{g.year}</h3>
                  <ol className="ev-list">
                    {g.items.map((it) => <Card key={it.id} it={it} t={t} galleryFor={galleryFor} />)}
                  </ol>
                </section>
              ))}
            </div>
          </section>
        </div>
        {items.filter((it) => it.detail).map((it) => <Panel key={it.id} it={it} t={t} upcoming={upcoming} galleryFor={galleryFor} />)}
      </main>
    </>
  );
};
