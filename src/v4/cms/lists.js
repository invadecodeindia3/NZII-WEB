/**
 * The site's lists (people, news, publications, gallery, calls, …): Sanity's when it has them, otherwise the
 * ones in ../data. Sanity's items have the same fields as the code's, except that a picture is a Sanity picture;
 * these hooks turn it back into the file address the components already use.
 */
import { useMemo } from 'react';
import { pic, picture, siteLink, useCms } from './cms';
import { GALLERY } from '../data/gallery';
import { GALLERY_FOCUS, GALLERY_WHOLE } from '../data/galleryFocus';
import { UPCOMING } from '../data/upcoming';
import { NEWS_ITEMS } from '../data/newsItems';
import { ADMIN, COLLABORATORS, CORE_PARTNERS, PAST, PIS, RESEARCHERS } from '../data/people';

const src = (v) => {
  const p = pic(v);
  return p ? p.src : undefined;
};

// Sanity keeps empty fields out of a document; the components expect '' or undefined, which is the same.
const person = (p) => ({ ...p, photo: src(p.photo) });

export const usePeople = () => {
  const { list } = useCms();
  return useMemo(() => {
    const pis = list('people.pis', PIS).map(person);
    const researchers = list('people.researchers', RESEARCHERS).map(person);
    const admin = list('people.admin', ADMIN).map(person);
    const past = list('people.past', PAST).map(person);
    const corePartners = list('people.corePartners', CORE_PARTNERS).map((o) => ({ ...o, logo: src(o.logo), team: (o.team || []).map(person) }));
    const collaborators = list('people.collaborators', COLLABORATORS).map((c) => ({ ...c, photo: src(c.photo), news: c.news || [] }));
    return { PIS: pis, RESEARCHERS: researchers, ADMIN: admin, PAST: past, CORE_PARTNERS: corePartners, COLLABORATORS: collaborators };
  }, [list]);
};

// a picture in a page's list ({ image | src, sm, alt }): the shape the components use
export const photo = (item) => {
  const p = pic(item.image) || (item.src ? { src: item.src } : null);
  if (!p) return null;
  return { src: p.src, sm: p.sm || item.sm || null, w: p.w || item.w, h: p.h || item.h, position: p.position || null, alt: (p.alt || item.alt || ''), changed: !!p.changed };
};

export { src as picSrc };

// The upcoming event (Whole site → Upcoming event): the Home pop-up, the highlight strip and News & Events use it.
export const useUpcoming = () => {
  const { t, url, img, file } = useCms();
  return useMemo(() => {
    const flyer = img('site.upcoming.flyer', UPCOMING.flyer, '');
    const until = t('site.upcoming.showUntil', UPCOMING.until);
    const todayIST = new Date(Date.now() + 19800000).toISOString().slice(0, 10);
    return {
      ...UPCOMING,
      id: t('site.upcoming.newsItemId', UPCOMING.id),
      to: siteLink(url('site.upcoming.link', UPCOMING.to)),
      name: t('site.upcoming.name', UPCOMING.name),
      title: t('site.upcoming.title', UPCOMING.title),
      subtitle: t('site.upcoming.subtitle', UPCOMING.subtitle),
      when: t('site.upcoming.when', UPCOMING.when),
      where: t('site.upcoming.where', UPCOMING.where),
      status: t('site.upcoming.status', UPCOMING.status),
      flyerAlt: t('site.upcoming.flyerDescription', UPCOMING.flyerAlt),
      flyer: flyer.src,
      flyerSm: flyer.changed ? flyer.sm || flyer.src : UPCOMING.flyerSm,
      flyerW: flyer.changed && flyer.w ? flyer.w : 1400,
      flyerH: flyer.changed && flyer.h ? flyer.h : 2027,
      pdf: file('site.upcoming.flyerPdf', UPCOMING.pdf),
      until,
      active: todayIST <= until,
    };
  }, [t, url, img, file]);
};

// News & Events → News items
export const useNews = () => {
  const { list } = useCms();
  return useMemo(() => list('news.items', NEWS_ITEMS), [list]);
};

// News & Events → Gallery: events, each with its photos and videos. A photo or video still is
// { src, sm, w, h, alt, focus, whole } here; from Sanity, its crop point (hotspot) is the focus.
const galleryItem = (it) => {
  const p = picture(it.image) || picture(it);
  if (!p) return null;
  const local = !p.changed && p.src;
  return {
    video: it.video || undefined,
    label: it.label,
    src: p.src,
    sm: p.sm || p.src,
    w: p.w || it.w,
    h: p.h || it.h,
    alt: p.alt || it.alt || '',
    focus: p.changed ? p.position : GALLERY_FOCUS[local] || null,
    whole: it.whole != null ? !!it.whole : GALLERY_WHOLE.has(local),
  };
};
export const useGallery = () => {
  const { list } = useCms();
  return useMemo(() => list('gallery.events', GALLERY).map((g) => ({ ...g, items: (g.items || []).map(galleryItem).filter(Boolean) })), [list]);
};
