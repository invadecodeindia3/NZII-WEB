/**
 * npm run cms:extract
 *
 * Reads every word, picture and list the V4 site takes from Sanity, straight from the code:
 *   t('home.hero.line1', 'What will it take')   url(…)   img('home.why.photo', '/assets/…jpg', 'alt')
 *   file(…)   list('news.items', NEWS_ITEMS)   <Pic k="home.why.photo" src="…" alt="…" />
 * and the Open Calls microsite's data-cms="…" attributes (public/open-calls/index.html).
 * The first part of a key is the page (one Sanity document, `page-<page>`), the rest the place on the page.
 *
 * Writes
 *   studio/schemaTypes/v4/generated.js   the Studio's documents and fields, page by page, in the site's order
 *   scripts/cms/seed-content.json        what the site shows today, for scripts/cms/seed.mjs to put into Sanity
 * and lists any text left in the pages that is not connected (so nothing is missed).
 */
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { createRequire, registerHooks } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const req = createRequire(path.join(ROOT, 'studio/package.json'));
const { parse } = req('@babel/parser');

// the pages, in the order of the site's menu: Sanity document id, Studio title
export const DOCS = [
  ['site', 'Whole site: menu, header, footer, pop-up'],
  ['home', 'Home'],
  ['who', 'Who we are'],
  ['people', 'Who we are: people and partners'],
  ['research', 'Research'],
  ['publications', 'Publications'],
  ['insights', 'Insights'],
  ['news', 'News & Events'],
  ['gallery', 'Gallery'],
  ['collaborate', 'Collaborate with us'],
  ['contact', 'Contact'],
  ['openCalls', 'Open Calls site'],
];
const DOC_KEYS = new Set(DOCS.map((d) => d[0]));

// the code, page by page in the same order (so the Studio's fields follow the pages from top to bottom)
const FILES = [
  'src/v4/App.jsx',
  'src/v4/components/SiteHeader.jsx',
  'src/v4/components/SiteFooter.jsx',
  'src/v4/components/Highlights.jsx',
  'src/v4/cms/lists.js',
  'src/v4/components/OpenCallsPopup.jsx',
  'src/v4/components/SiteSearch.jsx',
  'src/v4/pages/HomePage.jsx',
  'src/v4/home-fx/HomeFxA.jsx',
  'src/v4/pages/WhoWeArePage.jsx',
  'src/v4/components/CollaboratorCards.jsx',
  'src/v4/pages/DraftPage.jsx',
  'src/v4/pages/PublicationsPage.jsx',
  'src/v4/pages/InsightsPage.jsx',
  'src/v4/pages/NewsEventsPage.jsx',
  'src/v4/pages/GalleryPage.jsx',
  'src/v4/pages/CollaboratePage.jsx',
  'src/v4/components/CollabNetwork.jsx',
];

const CALLS = new Set(['t', 'tx', 'url', 'img', 'file', 'list', 'colour']);
const KIND = { t: 'text', tx: 'text', url: 'url', img: 'image', file: 'file', list: 'list', colour: 'colour' };

// the site's modules import each other without the .js ending (as Vite allows); Node needs it
registerHooks({
  resolve(spec, ctx, next) {
    try {
      return next(spec, ctx);
    } catch (e) {
      if (!spec.startsWith('.')) throw e;
      return next(spec + '.js', ctx);
    }
  },
});

// ---------------------------------------------------------------- reading the code
// the shared open calls list sets window.NZII_OPEN_CALLS; the data modules read it
globalThis.window = globalThis.window || {};
vm.runInThisContext(fs.readFileSync(path.join(ROOT, 'public/open-calls/calls.js'), 'utf8'));

const moduleCache = {};
const loadModule = async (from, spec) => {
  let p = path.resolve(path.dirname(from), spec);
  if (!fs.existsSync(p)) p = ['.js', '.jsx', '.mjs'].map((e) => p + e).find((x) => fs.existsSync(x));
  if (!p) throw new Error(`cannot find ${spec} from ${from}`);
  if (/\.jsx$/.test(p)) throw new Error(`a fallback comes from ${p}, which needs the browser`);
  return (moduleCache[p] = moduleCache[p] || (await import(pathToFileURL(p).href)));
};

const entries = []; // { doc, path: [...], kind, value, alt?, sm?, file, order }
let order = 0;

const walk = (node, fn, parent) => {
  if (!node || typeof node.type !== 'string') return;
  fn(node, parent);
  for (const k of Object.keys(node)) {
    if (k === 'loc' || k === 'leadingComments' || k === 'trailingComments' || k === 'innerComments') continue;
    const v = node[k];
    if (Array.isArray(v)) v.forEach((x) => x && typeof x.type === 'string' && walk(x, fn, node));
    else if (v && typeof v.type === 'string') walk(v, fn, node);
  }
};

const literal = (n) => {
  if (!n) return undefined;
  if (n.type === 'StringLiteral') return n.value;
  if (n.type === 'TemplateLiteral' && n.expressions.length === 0) return n.quasis.map((q) => q.value.cooked).join('');
  return undefined;
};

for (const rel of FILES) {
  const file = path.join(ROOT, rel);
  const src = fs.readFileSync(file, 'utf8');
  const ast = parse(src, { sourceType: 'module', plugins: ['jsx'] });
  const imports = {};
  for (const n of ast.program.body) {
    if (n.type === 'ImportDeclaration') for (const s of n.specifiers) imports[s.local.name] = { from: n.source.value, name: s.imported ? s.imported.name : 'default' };
  }
  // constants written in the file itself (const SUGGEST = ['…'])
  const locals = {};
  for (const n of ast.program.body) {
    const d = n.type === 'ExportNamedDeclaration' ? n.declaration : n;
    if (d && d.type === 'VariableDeclaration') for (const v of d.declarations) if (v.id.type === 'Identifier' && v.init && /^(ArrayExpression|ObjectExpression|StringLiteral)$/.test(v.init.type)) locals[v.id.name] = src.slice(v.init.start, v.init.end);
  }
  const valueOf = async (n) => {
    const lit = literal(n);
    if (lit !== undefined) return lit;
    if (!n) return undefined;
    // NAME or NAME.a.b, imported from a data module
    const chain = [];
    let x = n;
    while (x.type === 'MemberExpression' && !x.computed) { chain.unshift(x.property.name); x = x.object; }
    if (x.type !== 'Identifier' || !(imports[x.name] || locals[x.name])) throw new Error(`${rel}: can't read the fallback ${src.slice(n.start, n.end)}`);
    let v;
    if (locals[x.name]) v = vm.runInNewContext(`(${locals[x.name]})`);
    else v = (await loadModule(file, imports[x.name].from))[imports[x.name].name];
    for (const c of chain) v = v == null ? v : v[c];
    return v;
  };
  const found = [];
  walk(ast, (n) => {
    if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && CALLS.has(n.callee.name)) {
      const key = literal(n.arguments[0]);
      if (!key || !/^[a-z]\w*(\.\w+)+$/.test(key) || !DOC_KEYS.has(key.split('.')[0])) return;
      found.push({ n, key, kind: KIND[n.callee.name], args: n.arguments });
    }
    if (n.type === 'JSXElement' && n.openingElement.name.name === 'Pic') {
      const at = Object.fromEntries(n.openingElement.attributes.filter((a) => a.name).map((a) => [a.name.name, a.value]));
      const key = literal(at.k);
      if (key) found.push({ n, key, kind: 'image', jsx: at });
    }
  });
  // a list read at the top of a component (const partners = list(…)) takes the place where it is first shown
  const decls = [];
  walk(ast, (n) => { if (n.type === 'VariableDeclarator' && n.id.type === 'Identifier' && n.init) decls.push(n); });
  const refs = [];
  walk(ast, (n) => { if (n.type === 'Identifier') refs.push(n); });
  for (const f of found) {
    f.at = f.n.start;
    const d = decls
      .filter((x) => !/Function/.test(x.init.type) && x.init.start <= f.n.start && f.n.end <= x.init.end)
      .sort((x, y) => x.init.end - x.init.start - (y.init.end - y.init.start))[0];
    if (!d) continue;
    const use = refs.find((r) => r.name === d.id.name && r.start > d.end);
    if (use) f.at = use.start;
  }
  for (const f of found.sort((a, b) => a.at - b.at)) {
    const e = { doc: f.key.split('.')[0], path: f.key.split('.').slice(1), kind: f.kind, file: rel, order: order++ };
    if (f.jsx) {
      e.value = literal(f.jsx.src);
      e.sm = literal(f.jsx.sm);
      e.alt = f.jsx.alt ? literal(f.jsx.alt) ?? '' : '';
    } else {
      e.value = await valueOf(f.args[1]);
      if (f.kind === 'image') e.alt = f.args[2] ? await valueOf(f.args[2]) : '';
    }
    entries.push(e);
  }
}

// the open calls themselves: the shared list, with each call's indicative scope as { title, text, subItems }
const OC = window.NZII_OPEN_CALLS;
const scopeItem = (s) => ({ title: s[0], text: s[1], ...(Array.isArray(s[2]) ? { subItems: s[2].map((x) => ({ title: x[0], text: x[1] })) } : {}) });
entries.push({
  doc: 'openCalls', path: ['round'], kind: 'round', order: order++,
  value: {
    name: OC.round, deadline: OC.deadline, decision: OC.decision, eoi: OC.eoi,
    commonDoc: OC.commonDoc, guidelinesDoc: OC.guidelinesDoc, collaboration: OC.collaboration, howToApply: OC.howToApply,
    calls: OC.calls.map((c) => ({ ...c, scope: Array.isArray(c.scope) ? c.scope.map(scopeItem) : undefined })),
  },
});

// the site's colours (src/v4/cms/themeFields.js): Whole site → Colours and background
{
  const T = await import(pathToFileURL(path.join(ROOT, 'src/v4/cms/themeFields.js')).href);
  for (const [group, list] of [['brand', T.BRAND], ['lightMode', T.LIGHT], ['darkMode', T.DARK]]) {
    for (const [k, , d, title] of list) entries.push({ doc: 'site', path: ['colours', group, k], kind: 'colour', value: d, label: title, order: order++ });
  }
}

// the microsite's own words: data-cms="openCalls.section.field" (plain text) or data-cms-rich (with links)
const ocHtml = fs.readFileSync(path.join(ROOT, 'public/open-calls/index.html'), 'utf8');
const ocWords = await import(pathToFileURL(path.join(ROOT, 'scripts/cms/open-calls-words.mjs')).href).then((m) => m.readWords(ocHtml, fs.readFileSync(path.join(ROOT, 'public/open-calls/fx.js'), 'utf8'))).catch((e) => {
  if (e.code === 'ERR_MODULE_NOT_FOUND') return [];
  throw e;
});
for (const w of ocWords) {
  entries.push({
    doc: 'openCalls', path: w.key.split('.').slice(1), order: order++, label: w.label,
    kind: w.image ? 'image' : w.list ? 'list' : w.rich ? 'rich' : 'text', value: w.value, alt: w.alt,
  });
}

// ---------------------------------------------------------------- the Studio's fields
const LABELS = {
  page: 'Browser tab', browserTitle: 'Title in the browser tab', hero: 'Top of the page', titleTeal: 'Title (part in teal)',
  lead: 'Introduction', label: 'Small label above', text: 'Text', button: 'Button', button1: 'First button', button2: 'Second button',
  button3: 'Third button', button4: 'Fourth button', menu: 'Menu', header: 'Header', footer: 'Footer', logo: 'Logo',
  logoDark: 'Logo (dark mode)', highlights: 'Strip under the page title (upcoming event and open calls)', upcoming: 'Upcoming event',
  popup: 'Open calls pop-up (Home page)', search: 'Site search', items: 'Items', photo: 'Photo', photos: 'Photos', alt: 'Description of the picture',
  src: 'Picture', url: 'Link', link: 'Link', title: 'Title', subtitle: 'Subtitle', name: 'Name', role: 'Role', meta: 'Date and place',
  summary: 'Summary', body: 'Text', detail: 'Reading panel ("Read more")', id: 'Link name (#)', news: 'News items', year: 'Year',
  featured: 'Shown large', flag: 'Flag (e.g. Latest)', flagUpcoming: 'Flag in the "upcoming" colour', face: 'Portrait', badge: 'Logo badge',
  videos: 'Videos', photosButton: 'Show a "See the photos" button', galleryText: 'Gallery link text', flyer: 'Show the upcoming event’s flyer',
  flyerLinkText: 'Flyer link text', links: 'Links to other websites', scholar: 'Google Scholar link', linkedin: 'LinkedIn link', orcid: 'ORCID link',
  initials: 'Initials', alsoPi: 'Also a Principal Investigator', desc: 'Description', team: 'Team', shortName: 'Short name', key: 'Short code',
  logos: 'Logos', pis: 'Principal Investigators', researchers: 'Researchers', admin: 'Admin and Communications team', past: 'Past researchers and collaborators',
  corePartners: 'Core partners', collaborators: 'Collaborators', round: 'The round and its calls', calls: 'Calls', no: 'Number', theme: 'Theme',
  leadRole: 'Lead’s role', leadNote: 'Note when there is no lead yet', about: 'About the call (paragraphs)', scope: 'Indicative scope',
  scopeIntro: 'Before the scope', scopeOutro: 'After the scope', delivIntro: 'Before the deliverables', deliverables: 'Deliverables',
  delivOutro: 'After the deliverables', expertiseIntro: 'Before the expertise', expertise: 'Expertise sought', expertiseOutro: 'After the expertise',
  eoiIntro: 'Before the EOI points', eoi: 'Expression of interest', openTopic: 'Open topic (no fixed theme)', doc: 'Call document (PDF)',
  file: 'File (PDF)', pages: 'Pages', kb: 'Size (KB)', deadline: 'Last date', decision: 'Shortlisting date', commonDoc: 'All calls in one document (PDF)',
  guidelinesDoc: 'General guidelines (PDF)', collaboration: 'What the collaboration involves', howToApply: 'How to apply', subItems: 'Sub-points',
  status: 'Open or closed', monthsLabel: 'Length of stay', type: 'Type', ym: 'Year and month (for ordering, YYYY-MM)', date: 'Date shown',
  venue: 'Where published', authors: 'Authors', note: 'Note', events: 'Events', video: 'Video link', whole: 'Show the whole picture (no crop)',
  types: 'Types of publication', one: 'Name of one', category: 'Category', dateTime: 'Date (YYYY-MM)', paper: 'Research paper link',
  c: 'Colour', principles: 'Our principles', questions: 'Questions', cards: 'Cards', email: 'Email address',
};
// labels for a field in one place only ('doc.section.field', or inside a list 'doc.list.field')
const LABELS_AT = {
  'home.why': 'Why NZII exists', 'home.qualities': 'A more complete picture (four cards)', 'home.collaboration': 'Collaborative model (Led by India)',
  'home.work': 'Explore our work', 'home.latest': 'Latest news (three cards)', 'home.closing': 'Closing section',
  'home.collaboration.supporters': 'Supported by (logos)', 'home.collaboration.corePartners': 'Core partners (logos)',
  'who.about': 'About NZII', 'who.team': 'NZII team', 'who.involved': 'Get involved', 'who.advisory': 'Advisory Committee', 'who.funders': 'Funders',
  'who.principles.items': 'The principles', 'who.funders.others': 'Other funders (tiles)', 'who.team.photos': 'Photo strip',
  'people.researchers.lead': 'Leads the research', 'people.corePartners.team.lead': 'Leads the team',
  'news.items': 'News items (newest first)', 'news.items.videos.label': 'Button text (e.g. Watch Day 1)', 'news.items.videos.url': 'Video link (YouTube)',
  'news.items.summary': 'Summary on the card', 'news.items.meta': 'Date and place on the card', 'news.items.detail.meta': 'Date and place in the panel',
  'news.items.detail.summary': 'Summary in the panel', 'news.items.detail.links.text': 'Button text', 'news.labels': 'Buttons and labels',
  'gallery.events.news': 'News item it belongs to (its link name)', 'gallery.events.items': 'Photos and videos', 'gallery.events.items.label': 'Video button text',
  'gallery.labels': 'Buttons and labels', 'publications.labels': 'Buttons and labels', 'insights.labels': 'Buttons and labels',
  'people.collaborators.news': 'NZII news they took part in', 'people.collaborators.news.date': 'Date (YYYY-MM)',
  'openCalls.round.eoi': 'EOI form address (if somewhere else)', 'openCalls.round.calls.eoi': 'What the EOI should set out',
  'openCalls.round.name': 'Round name (e.g. Round 2)', 'openCalls.round.calls.lead': 'NZII Academic Lead', 'openCalls.round.calls.id': 'Link name (#call-…)',
  'site.upcoming.newsItemId': 'Its news item (link name)', 'site.upcoming.showUntil': 'Show until (YYYY-MM-DD)', 'site.upcoming.flyerPdf': 'Flyer (PDF)',
  'site.upcoming.flyerDescription': 'Description of the flyer', 'site.search.pages': 'Pages the search finds', 'site.search.suggestions': 'Suggestions under the search box',
  'publications.items': 'Publications', 'insights.items': 'Articles', 'collaborate.round': 'Current round (panel)', 'collaborate.intro': 'Top of the page',
  'collaborate.calls': 'Call tiles', 'collaborate.collaborators': 'Meet the collaborators', 'collaborate.question': 'Still have a question?',
  'collaborate.network': 'Network graphic',
  'site.colours': 'Colours and background', 'site.colours.brand': 'Brand colours (light and dark mode)', 'site.colours.lightMode': 'Light mode',
  'site.colours.darkMode': 'Dark mode', 'site.header': 'Header (logos)', 'site.menu': 'Menu',
  'openCalls.header': 'Header', 'openCalls.home': 'Home page', 'openCalls.allCalls': 'Open calls page', 'openCalls.guidelines': 'Guidelines page',
  'openCalls.faqs': 'FAQs page', 'openCalls.eoiForm': 'EOI form page (the text above the form)', 'openCalls.afterSending': 'After sending an EOI',
  'openCalls.privacy': 'Privacy notice', 'openCalls.footer': 'Footer', 'openCalls.labels': 'Labels the page writes (statuses, buttons, call pages)',
  'openCalls.faqs.groups': 'Questions and answers', 'openCalls.faqs.groups.questions': 'Questions', 'openCalls.faqs.groups.questions.answer': 'Answer',
  'openCalls.header.nav': 'Logos', 'openCalls.header.mainNav': 'Menu', 'openCalls.header.mobileNav': 'Menu on phones', 'openCalls.footer.ftNav': 'Footer links',
  'openCalls.home.top': 'Top of the page', 'openCalls.home.hwCalls': 'Open calls for collaboration', 'openCalls.home.hwGuide': 'Collaboration process at a glance',
  'openCalls.home.hwTimeline': 'Important dates', 'openCalls.home.hwProgramme': 'About the programme', 'openCalls.home.hwContact': 'Questions? (contact)',
  'openCalls.home.toc': 'On this page', 'openCalls.allCalls.section1': 'The round', 'openCalls.guidelines.glAbout': 'About NZII',
  'openCalls.guidelines.glCollab': 'What the collaboration involves', 'openCalls.guidelines.glResearcher': 'The researcher', 'openCalls.guidelines.glFunds': 'What NZII funds',
  'openCalls.guidelines.glWho': 'Who can apply', 'openCalls.guidelines.glEoi': 'What to include in your EOI', 'openCalls.guidelines.glProcess': 'Process and timeline',
  'openCalls.guidelines.glTerms': 'Terms and conditions', 'openCalls.guidelines.glNext': 'Questions', 'openCalls.afterSending.section1': 'What you filled in',
  'openCalls.afterSending.section2': 'What happens next', 'openCalls.privacy.section1': 'Who we are', 'openCalls.privacy.section2': 'What we collect',
  'openCalls.privacy.section3': 'Why we use it', 'openCalls.privacy.section4': 'Who sees it', 'openCalls.privacy.section5': 'How long we keep it',
  'openCalls.privacy.section6': 'Your rights',
  'site.menu.whoWeAre': 'Who we are', 'site.menu.whoWeAreAbout': 'Who we are → About NZII', 'site.menu.whoWeAreTeam': 'Who we are → NZII team',
  'site.menu.whoWeAreCollaborators': 'Who we are → Collaborators', 'site.menu.whoWeAreFunders': 'Who we are → Funders',
  'site.menu.researchResearch': 'Research → Research', 'site.menu.researchPublications': 'Research → Publications', 'site.menu.researchInsights': 'Research → Insights',
  'site.menu.news': 'News & Events', 'site.menu.newsNews': 'News & Events → News & Events', 'site.menu.newsGallery': 'News & Events → Gallery',
  'site.menu.backToSite': 'Link back to the NZII website', 'site.footer.about': 'About text', 'site.footer.spp': 'School of Public Policy link text',
  'site.footer.sppLink': 'School of Public Policy web address', 'site.footer.linkWhoWeAre': 'Link: Who we are', 'site.footer.linkResearch': 'Link: Research',
  'site.footer.linkPublications': 'Link: Publications', 'site.footer.linkInsights': 'Link: Insights', 'site.footer.linkNews': 'Link: News & Events',
  'site.footer.linkCollaborate': 'Link: Collaborate', 'site.footer.linkContact': 'Link: Contact', 'site.footer.bottomLeft': 'Bottom line, left',
  'site.footer.bottomRight': 'Bottom line, right', 'site.upcoming.flyer': 'Flyer (picture)', 'site.upcoming.status': 'Status line (e.g. Applications closed …)',
  'site.upcoming.link': 'Link (its news item)', 'site.popup.flyerWord': 'The word “flyer”', 'site.popup.pillSee': 'Small button: See',
  'site.popup.pillCollaborate': 'Small button: Collaborate', 'site.popup.textBefore': 'Text before the link', 'site.popup.textLink': 'Link text',
  'site.popup.textAfter': 'Text after the link', 'site.popup.and': 'The word “and”', 'site.popup.more': 'The word “more”', 'site.popup.lastDateTbc': 'When there is no last date yet',
  'site.search.pages.to': 'Page address', 'site.search.pages.ext': 'Opens in a new tab', 'site.search.keys': 'Keyboard hint', 'site.search.close': 'Close button',
  'site.search.nothingFoundTip': 'Nothing found: tip', 'who.team.piRole': 'Role under each Principal Investigator', 'who.team.piInstitution': 'Institution under each Principal Investigator',
  'who.team.iitdTitle': 'IIT Delhi title', 'who.funders.mainLogo': 'Main funder: logo', 'who.funders.mainCaption': 'Main funder: caption',
  'who.funders.mainTitle': 'Main funder: title', 'who.funders.mainText': 'Main funder: text', 'who.funders.mainButton': 'Main funder: button',
  'who.collaborators.newsLabel': 'Pop-up heading over their news', 'home.hero.collageDescription': 'Description of the collage (for screen readers)',
  'home.hero.line1': 'Title, line 1', 'home.hero.line2': 'Title, line 2', 'home.hero.line3': 'Title, line 3 (teal)',
  'home.collaboration.ledByLink': 'Led by: web address', 'home.collaboration.ledByLogo': 'Led by: logo', 'home.collaboration.ledByName': 'Led by: name',
  'home.collaboration.ledByLabel': 'Led by: label', 'home.work.featured': 'Featured research card', 'home.work.collaborate': 'Collaborate card', 'home.work.publications': 'Publications card',
  'home.latest.viewAll': 'View all link', 'home.globe': 'Globe (next to the title)', 'home.globe.delhiTag': 'Label on IIT Delhi',
  'home.globe.peopleLabel': 'Figure 1: label', 'home.globe.billion': 'Figure 1: the word “billion”', 'home.globe.peopleLine': 'Figure 1: line under (after the %)',
  'home.globe.emissionsLabel': 'Figure 2: label (before the year)', 'home.globe.emissionsLine': 'Figure 2: line under (after the %)',
  'home.globe.perPersonLabel': 'Figure 3: label', 'home.globe.tonnes': 'Figure 3: the word “tonnes”', 'home.globe.worldAverage': 'Figure 3: line under (before the number)',
  'home.globe.commitmentLabel': 'Figure 4: label', 'home.globe.netZeroBy': 'Figure 4: before the year', 'home.globe.yearsFromNow': 'Figure 4: line under (after the number)',
  'home.globe.sourceEmissions': 'Source line: “Emissions”', 'home.globe.sourceEstimate': 'Source line: “estimate”', 'home.globe.sourceFrom': 'Source line: “from”',
  'home.globe.sourcePopulation': 'Source line: “population from”', 'home.globe.dragHint': 'Source line: last sentence', 'home.why.closing': 'Closing paragraph', 'home.why.subtitle': 'Subheading',
  'news.events.title': 'Events heading (for screen readers)', 'collaborate.round.whoText': 'Who can apply: text', 'collaborate.round.whoLabel': 'Who can apply: label',
  'collaborate.question.textBefore': 'Text before the email', 'collaborate.question.textMiddle': 'Text after the email', 'collaborate.calls.callWord': 'The word “Call”',
  'collaborate.calls.leadLabel': 'Before the lead’s name', 'collaborate.calls.openTopicText': 'Line on the open-topic tile',
};
const human = (k, where = '') => LABELS_AT[where ? `${where}.${k}` : k] || LABELS[k] || k.replace(/([a-z])([A-Z0-9])/g, '$1 $2').replace(/^./, (c) => c.toUpperCase()).replace(/ ([A-Z])(?=[a-z])/g, (m, c) => ' ' + c.toLowerCase());

const IMG = /\.(jpe?g|png|webp|svg|gif|avif)(\?.*)?$/i;
const PDF = /\.pdf(\?.*)?$/i;
const isImgPath = (v) => typeof v === 'string' && v.startsWith('/') && IMG.test(v);
const isPdfPath = (v) => typeof v === 'string' && PDF.test(v);
const PICTURE_KEYS = new Set(['src', 'sm', 'xl', 'w', 'h', 'alt']);
const isPictureObject = (o) => o && typeof o === 'object' && !Array.isArray(o) && isImgPath(o.src) && Object.keys(o).every((k) => PICTURE_KEYS.has(k));
const isBlocks = (a) => Array.isArray(a) && a.length > 0 && a.every((b) => b && b._type === 'block');

// fields some items have although none of the code's items fills them
const EXTRA = {
  'openCalls.round': [['deadline', 'string', 'The EOI deadline, e.g. 2027-01-31 or 2027-01-31T23:59:00+05:30. Leave empty while it is to be confirmed.'], ['decision', 'string', 'e.g. 2027-03-01'], ['eoi', 'string', 'The online EOI form address, if it is somewhere else']],
  'openCalls.round.calls': [['deadline', 'string', 'This call’s own last date (otherwise the round’s applies), e.g. 2027-01-31'], ['status', 'string', '“closed” closes the call now, “open” keeps it open; empty follows the dates', ['open', 'closed']], ['monthsLabel', 'string', 'e.g. 3 to 12 months']],
  'gallery.events.items': [['whole', 'boolean', 'For designed cards and posters']],
  'insights.items': [['file', 'file', 'The article as a PDF (or give a web address in Link)']],
};

const fieldFor = (name, samples, where) => {
  const vals = samples.filter((v) => v !== undefined && v !== null);
  const title = human(name, where);
  const base = { name, title };
  if (!vals.length) return { ...base, type: 'string' };
  const v = vals[0];
  if (typeof v === 'boolean') return { ...base, type: 'boolean' };
  if (typeof v === 'number') return { ...base, type: 'number' };
  if (typeof v === 'string') {
    if (vals.every(isImgPath)) return { ...base, type: 'image' };
    if (vals.every(isPdfPath)) return { ...base, type: 'file' };
    const long = vals.some((s) => s.length > 90 || s.includes('\n'));
    return { ...base, type: long ? 'text' : 'string' };
  }
  if (Array.isArray(v)) {
    const all = vals.flat();
    if (isBlocks(v)) return { ...base, type: 'rich' };
    if (all.every((x) => typeof x === 'string')) {
      return { ...base, type: 'array', of: { type: all.some((s) => s.length > 90) ? 'text' : 'string' } };
    }
    return { ...base, type: 'array', of: objectFor(all, `${where}.${name}`) };
  }
  if (isPictureObject(v)) return { ...base, type: 'image' };
  if (typeof v === 'object') {
    // { url, pages, kb } for a PDF: the file and its details
    return { ...base, type: 'object', fields: fieldsOf(vals, `${where}.${name}`) };
  }
  return { ...base, type: 'string' };
};

// an item of a list: its fields across all items; a picture (src, sm, xl, w, h, alt) becomes one `image` field
const fieldsOf = (objs, where) => {
  const keys = [];
  for (const o of objs) for (const k of Object.keys(o)) if (!keys.includes(k)) keys.push(k);
  const hasPic = objs.some((o) => isImgPath(o.src));
  const out = [];
  for (const k of keys) {
    if (k.startsWith('_')) continue;
    if (hasPic && ['sm', 'xl', 'w', 'h', 'alt'].includes(k)) continue;
    if (hasPic && k === 'src') { out.push({ name: 'image', title: 'Picture', type: 'image' }); continue; }
    if (['w', 'h'].includes(k) && objs.some((o) => o.src)) continue;
    const samples = objs.map((o) => o[k]);
    if (k === 'url' && samples.filter(Boolean).every(isPdfPath)) { out.push({ name: 'file', title: 'File (PDF)', type: 'file' }); continue; }
    out.push(fieldFor(k, samples, where));
  }
  for (const [name, type, description, options] of EXTRA[where.replace(/^\./, '')] || []) {
    if (!out.some((f) => f.name === name)) out.push({ name, title: human(name, where), type, description, ...(options ? { options } : {}) });
  }
  return out;
};
// named after its place, so the name stays the same each time the Studio is made
const objectFor = (objs, where) => ({ type: 'object', name: `v4_${where.replace(/^\./, '').replace(/[^A-Za-z0-9]+/g, '_')}`, fields: fieldsOf(objs.filter((o) => o && typeof o === 'object'), where) });

// the tree of each page: sections (objects) and fields, in the order they appear on the page
const docs = Object.fromEntries(DOCS.map(([id, title]) => [id, { id, title, fields: [] }]));
const placeOf = (doc, p) => {
  let fields = docs[doc].fields;
  let at = doc;
  for (const part of p.slice(0, -1)) {
    let f = fields.find((x) => x.name === part);
    if (!f) fields.push((f = { name: part, title: human(part, at), type: 'object', fields: [] }));
    at += '.' + part;
    if (f.type !== 'object') throw new Error(`${doc}.${p.join('.')}: ${part} is both a field and a section`);
    fields = f.fields;
  }
  return fields;
};
for (const e of [...entries].sort((a, b) => a.order - b.order)) {
  const fields = placeOf(e.doc, e.path);
  const name = e.path[e.path.length - 1];
  const existing = fields.find((x) => x.name === name);
  const where = `${e.doc}.${e.path.join('.')}`;
  const at = [e.doc, ...e.path.slice(0, -1)].join('.');
  const human_ = (n) => e.label || human(n, at);
  let f;
  if (e.kind === 'text') f = { name, title: human_(name), type: (e.value || '').length > 90 ? 'text' : 'string' };
  else if (e.kind === 'rich') f = { name, title: human_(name), type: 'rich' };
  else if (e.kind === 'url') f = { name, title: human_(name), type: 'string', description: 'A web address, or a page of this site such as /news-events' };
  else if (e.kind === 'image') f = { name, title: human_(name), type: 'image' };
  else if (e.kind === 'file') f = { name, title: human_(name), type: 'file' };
  else if (e.kind === 'colour') f = { name, title: human_(name), type: 'colour', original: e.value };
  else if (e.kind === 'list') {
    const arr = e.value || [];
    if (arr.every((x) => typeof x === 'string')) f = { name, title: human_(name), type: 'array', of: { type: arr.some((s) => s.length > 90) ? 'text' : 'string' } };
    else f = { name, title: human_(name), type: 'array', of: objectFor(arr, where) };
  } else if (e.kind === 'round') f = { name, title: human_(name), type: 'object', fields: fieldsOf([e.value], where) };
  if (existing) {
    if (existing.type !== f.type) throw new Error(`${where} is used as ${existing.type} and as ${f.type}`);
    continue;
  }
  fields.push(f);
}

// sections in the order of the page (where the code reads them in another order)
const SECTION_ORDER = {
  site: ['colours', 'menu', 'header', 'footer', 'highlights', 'upcoming', 'popup', 'search'],
  home: ['page', 'hero', 'globe', 'why', 'qualities', 'collaboration', 'work', 'latest', 'closing'],
  news: ['page', 'hero', 'events', 'items', 'labels'],
  gallery: ['page', 'hero', 'events', 'labels'],
  people: ['pis', 'researchers', 'admin', 'past', 'corePartners', 'collaborators'],
  research: ['page', 'hero'],
  contact: ['page', 'hero'],
  publications: ['page', 'hero', 'types', 'items', 'labels'],
  insights: ['page', 'hero', 'items', 'labels'],
  collaborate: ['page', 'intro', 'round', 'calls', 'collaborators', 'question', 'network'],
};
for (const [doc, want] of Object.entries(SECTION_ORDER)) {
  const rank = (f) => (want.includes(f.name) ? want.indexOf(f.name) : want.length);
  docs[doc].fields.sort((a, b) => rank(a) - rank(b));
}
// the Open Calls microsite: its pages first, the round and its calls last
{
  const want = ['header', 'home', 'allCalls', 'guidelines', 'faqs', 'eoiForm', 'afterSending', 'privacy', 'footer', 'labels', 'round'];
  const rank = (f) => (want.includes(f.name) ? want.indexOf(f.name) : want.length);
  docs.openCalls.fields.sort((a, b) => rank(a) - rank(b));
}

// ---------------------------------------------------------------- the content for Sanity
let keyNo = 0;
const newKey = () => `s${(keyNo++).toString(36)}`;
const stripV4 = (s) => (typeof s === 'string' ? s.replace(/^\/v4(?=\/|#|$)/, '') || '/' : s);
const LINK_FIELDS = new Set(['link', 'to', 'news']);

const seedImage = (v, alt) => {
  if (isImgPath(v)) return { _type: 'image', _local: { src: v }, ...(alt ? { alt } : {}) };
  if (v && isImgPath(v.src)) return { _type: 'image', _local: { src: v.src, sm: v.sm, xl: v.xl }, ...(v.alt || alt ? { alt: v.alt || alt } : {}) };
  return undefined;
};
const seedValue = (f, v, item) => {
  if (v === undefined || v === null) return undefined;
  switch (f.type) {
    case 'image': return seedImage(v, item && item.alt);
    case 'file': return isPdfPath(v) ? { _type: 'file', _localFile: v } : undefined;
    case 'rich': return v;
    case 'string': case 'text': return typeof v === 'string' ? (LINK_FIELDS.has(f.name) ? stripV4(v) : v) : String(v);
    case 'boolean': return !!v;
    case 'number': return Number(v);
    case 'array':
      if (!Array.isArray(v)) return undefined;
      if (f.of.type === 'object') return v.map((it) => ({ _type: f.of.name, _key: newKey(), ...seedObject(f.of.fields, it) }));
      return v.filter((x) => typeof x === 'string');
    case 'object': return { ...seedObject(f.fields, v) };
    default: return undefined;
  }
};
const seedObject = (fields, o) => {
  const out = {};
  for (const f of fields) {
    let v;
    if (f.name === 'image' && o.image === undefined && isImgPath(o.src)) v = seedImage(o, o.alt);
    else if (f.name === 'file' && o.file === undefined && isPdfPath(o.url)) v = { _type: 'file', _localFile: o.url };
    else v = seedValue(f, o[f.name], o);
    if (v !== undefined && !(Array.isArray(v) && v.length === 0 && f.type !== 'rich')) out[f.name] = v;
  }
  return out;
};

const content = {};
for (const e of entries) {
  const d = (content[e.doc] = content[e.doc] || {});
  let o = d;
  let fields = docs[e.doc].fields;
  for (const part of e.path.slice(0, -1)) {
    o = o[part] = o[part] || {};
    fields = fields.find((x) => x.name === part).fields;
  }
  const name = e.path[e.path.length - 1];
  if (o[name] !== undefined) continue;
  const f = fields.find((x) => x.name === name);
  const v = e.kind === 'image' ? seedImage({ src: e.value, sm: e.sm }, e.alt) || seedImage(e.value, e.alt)
    : e.kind === 'file' ? (isPdfPath(e.value) ? { _type: 'file', _localFile: e.value } : undefined)
    : e.kind === 'round' ? seedObject(f.fields, e.value)
    : e.kind === 'colour' ? e.value
    : seedValue(f, e.value);
  if (v !== undefined) o[name] = v;
}

// ---------------------------------------------------------------- write
const out = `// Made by \`npm run cms:extract\` (scripts/cms/extract.mjs) from the website's code: do not edit by hand.
// Each document is one page of the website; its sections and fields follow the page from top to bottom.
export const V4_DOCS = ${JSON.stringify(Object.values(docs).filter((d) => d.fields.length), null, 1)};
`;
fs.mkdirSync(path.join(ROOT, 'studio/schemaTypes/v4'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'studio/schemaTypes/v4/generated.js'), out);
fs.writeFileSync(path.join(ROOT, 'scripts/cms/seed-content.json'), JSON.stringify(content, null, 1));

const count = (fs_) => fs_.reduce((n, f) => n + (f.type === 'object' && f.fields ? count(f.fields) : 1), 0);
for (const d of Object.values(docs)) console.log(`${d.title.padEnd(44)} ${count(d.fields)} fields`);
console.log(`${entries.length} places in the code`);

// ---------------------------------------------------------------- anything left out?
// visible text in the pages that is not connected (JSX text with letters, and quoted aria-labels are left as they are)
const leftovers = [];
for (const rel of FILES.filter((f) => f.endsWith('.jsx'))) {
  const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  const ast = parse(src, { sourceType: 'module', plugins: ['jsx'] });
  walk(ast, (n, parent) => {
    if (n.type !== 'JSXText') return;
    const s = n.value.replace(/\s+/g, ' ').trim();
    if (!/[A-Za-z]{2,}/.test(s)) return;
    // screen-reader hints ("(opens in a new tab)") stay in the code
    const el = parent && parent.openingElement;
    const cls = el && el.attributes.find((a) => a.name && a.name.name === 'className');
    if (cls && cls.value && cls.value.value === 'sr-only') return;
    // the header's Open Calls menu (SiteHeader's `microsite` mode) is not shown on the site
    if (rel.endsWith('SiteHeader.jsx') && s === 'NZII website') return;
    leftovers.push(`${rel}:${n.loc.start.line}  ${s.slice(0, 80)}`);
  });
}
if (leftovers.length) {
  console.log(`\nText still written in the code (${leftovers.length}):`);
  leftovers.forEach((l) => console.log('  ' + l));
}
