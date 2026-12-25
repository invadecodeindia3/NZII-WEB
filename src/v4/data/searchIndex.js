// Everything the site search looks through: pages and their sections, people, news and events, and the open
// calls. People, calls, publications and news come from their lists (Sanity's, or the code's), so the search
// follows them: SiteSearch builds the index with buildIndex() from the same hooks the pages use.
import { OPEN_CALLS_SITE, personId } from './people';

const WHO = '/v4/who-we-are';
const person = (p, role, to) => ({ type: 'People', title: p.name, text: role || p.role || '', to });

export const SEARCH_PAGES = [
  { title: 'Home', text: 'What will it take for India to reach net zero? Envisioning development-enhancing net-zero pathways for India. 2070 emissions pathways', to: '/v4' },
  { title: 'Who we are', text: 'The people behind the Net Zero India Initiative. School of Public Policy, IIT Delhi', to: WHO },
  { title: 'About NZII', text: 'Who we are. Principles: rigorous, independent, collaborative, open', to: `${WHO}#about-nzii` },
  { title: 'NZII team', text: 'Who we are. Leadership, principal investigators, researchers, admin and communications team, core partners', to: `${WHO}#iit-delhi-team` },
  { title: 'Collaborators', text: 'Who we are. Researchers and institutions working with NZII', to: `${WHO}#partners-and-collaborators` },
  { title: 'Advisory Committee', text: 'Who we are. Experts from industry, policy, forestry, biodiversity and energy modelling', to: `${WHO}#advisory` },
  { title: 'Funders', text: 'Who we are. Schmidt Sciences, Research Frontier Networks, RFN, Giving Green, Princeton University', to: `${WHO}#funders` },
  { title: 'Research', text: 'Research themes, models, energy, land, employment', to: '/v4/research' },
  { title: 'Publications', text: 'Journal articles, book chapters, reports, conference presentations, datasets, papers', to: '/v4/publications' },
  { title: 'Insights', text: 'Articles based on NZII research papers, research findings explained', to: '/v4/insights' },
  { title: 'Gallery', text: 'Photos, pictures, videos from NZII workshops, conferences and events', to: '/v4/gallery' },
  { title: 'News & Events', text: 'Workshops, talks, conferences, seminars, announcements', to: '/v4/news-events' },
  { title: 'Collaborate with us', text: 'NZII Research Frontiers Network, open calls, Schmidt Sciences, academic collaborators, expression of interest', to: '/v4/collaborate' },
  { title: 'Contact', text: 'Email, address, get in touch', to: '/v4/contact' },
  { title: 'Open Calls: overview', text: 'IIT Delhi – Schmidt Sciences Open Calls. Collaboration process at a glance, call document, important dates', to: OPEN_CALLS_SITE, ext: true },
  { title: 'Open Calls: how to apply', text: 'Application steps, expression of interest, EOI, eligibility, faculty, research scientists', to: `${OPEN_CALLS_SITE}#guidelines`, ext: true },
  { title: 'Open Calls: EOI form', text: 'Expression of interest form, EOI questions, application form, fill in online, submit, express interest', to: `${OPEN_CALLS_SITE}#apply`, ext: true },
  { title: 'Open Calls: FAQs', text: 'Frequently asked questions, eligibility, funding, selection', to: `${OPEN_CALLS_SITE}#faqs`, ext: true },
  { title: 'Open Calls: general guidelines', text: 'NZII Research Frontiers Network, who can apply, what NZII funds, expression of interest, EOI, process and timeline, open topic', to: `${OPEN_CALLS_SITE}#guidelines`, ext: true },
];

export const buildIndex = ({ PAGES = SEARCH_PAGES, OPEN_CALLS, PUBLICATIONS, PUB_TYPES, NEWS, PIS, RESEARCHERS, ADMIN, CORE_PARTNERS, COLLABORATORS, PAST }) => [
  ...PAGES.map((p) => ({ type: 'Page', ...p, ext: p.ext || /^\/open-calls/.test(p.to) })),
  ...OPEN_CALLS.calls.map((c) => ({ type: 'Open call', title: c.title, text: `Call ${c.no} · ${c.theme} · ${OPEN_CALLS.round} · stay ${c.stay}`, to: `${OPEN_CALLS_SITE}#call-${c.id}`, ext: true })),
  ...PUBLICATIONS.map((p) => ({ type: 'Publication', title: p.title, text: `${PUB_TYPES.find((t) => t.key === p.type).one} · ${p.venue}${p.date ? ' · ' + p.date : ''}${p.authors ? ' · ' + p.authors : ''}`, to: p.link || '/v4/publications', ext: !!p.link })),
  // a news item: its card's place and line, and its summary
  ...NEWS.map((n) => ({ type: 'News & Events', title: n.title, text: `${n.meta}. ${n.summary || n.text || ''}`, to: `/v4/news-events#${n.id}` })),
  ...PIS.map((p) => person(p, 'Principal Investigator, IIT Delhi', `${WHO}#${personId(p.name)}`)),
  ...RESEARCHERS.filter((p) => !p.alsoPi).map((p) => person(p, `${p.role}, IIT Delhi`, `${WHO}#${personId(p.name)}`)),
  ...ADMIN.map((p) => person(p, `${p.role}, IIT Delhi`, `${WHO}#${personId(p.name)}`)),
  ...CORE_PARTNERS.flatMap((org) => [
    { type: 'Partner', title: org.name, text: org.desc, to: `${WHO}#partner-teams` },
    ...(org.team || []).map((p) => person(p, `${p.role ? p.role + ', ' : ''}${org.shortName || org.name}`, `${WHO}#${personId(p.name)}`)),
  ]),
  ...COLLABORATORS.map((p) => person(p, `Collaborator · ${p.role}`, `${WHO}#partners-and-collaborators`)),
  ...PAST.map((p) => person(p, `Past · ${p.role}`, `${WHO}#iitd-team`)),
];

const fold = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, '');

/** Every word typed must appear; a match in the title counts for more than one in the text. */
export const search = (index, query, limit = 12) => {
  const words = fold(query).split(/[^a-z0-9]+/).filter(Boolean);
  if (!words.length) return [];
  return index.map((item, i) => {
    const title = fold(item.title);
    const all = `${title} ${fold(item.text || '')} ${fold(item.type)}`;
    if (!words.every((w) => all.includes(w))) return null;
    const score = words.reduce((n, w) => n + (title.startsWith(w) ? 6 : title.includes(w) ? 4 : 1), 0);
    return { item, score, i };
  })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, limit)
    .map((r) => r.item);
};
