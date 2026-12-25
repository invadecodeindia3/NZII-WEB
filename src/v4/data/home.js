// Lists on the Home page. Sanity has the same lists (Home page → …); what is here shows until Sanity has them,
// and whenever Sanity can't be reached.

export const CHOICES = [
  'Where should new energy infrastructure be built?',
  'How much land and water could different pathways require?',
  'What happens to jobs and livelihoods?',
  'How might energy choices affect air quality and health?',
  'Where will investment flow?',
  'And will the costs and benefits of the transition be shared equitably?',
];

const Q = '/assets/photos/qualities';
export const QUALITIES = [
  { title: 'Integrated', text: 'Connecting energy and emissions with development and natural-resource outcomes.', src: `${Q}/card-integrated.jpg`, sm: `${Q}/card-integrated-sm.jpg`, alt: 'Farmers working a chickpea field beneath wind turbines, Tamil Nadu' },
  { title: 'Spatially resolved', text: 'Moving beyond national averages to understand how pathways and impacts could differ across states, districts and places.', src: `${Q}/card-spatial.jpg`, sm: `${Q}/card-spatial-sm.jpg`, alt: 'Farm plots seen from above, Punjab' },
  { title: 'Development-centred', text: 'Keeping employment, health, energy access, equity and economic development alongside mitigation.', src: `${Q}/card-development.jpg`, sm: `${Q}/card-development-sm.jpg`, alt: 'Women at work in a green field, Gujarat' },
  { title: 'Rigorous & Open', text: 'Building robust research, models and datasets that others can examine, use and build upon.', src: `${Q}/card-open.jpg?v=2`, sm: `${Q}/card-open-sm.jpg?v=2`, alt: 'Participants map together on a laptop at an OpenStreetMap session, Wiki Conference India, Mohali' },
];

export const CORE_PARTNER_LOGOS = [
  { name: 'Prayas (Energy Group)', url: 'https://energy.prayaspune.org/', src: '/assets/logos/prayas-energy-group.png', alt: 'Prayas (Energy Group) website, opens in a new tab' },
  { name: 'Princeton University', url: 'https://www.princeton.edu/', src: '/assets/logos/princeton-university.png', alt: 'Princeton University website, opens in a new tab' },
];

export const SUPPORTERS = [
  { name: 'Schmidt Sciences', url: 'https://www.schmidtsciences.org/', src: '/assets/logos/schmidt-sciences.svg', alt: 'Schmidt Sciences website, opens in a new tab' },
  { name: 'Giving Green', url: 'https://www.givinggreen.earth/', src: '/assets/logos/giving-green.webp', alt: 'Giving Green website, opens in a new tab' },
  { name: 'Princeton University', url: 'https://www.princeton.edu/', src: '/assets/logos/princeton-university.png', alt: 'Princeton University website, opens in a new tab' },
];

// the three cards under "Latest from the Net Zero India Initiative"; each opens its own item on News & Events
export const HOME_NEWS = [
  { link: '/v4/news-events#2026-11-cop31', src: '/assets/photos/gallery/2026-11-cop31/cop31_nzx_side_event_02-sm.jpg', alt: '', category: 'News & Updates', title: 'At COP31, NZII explores two routes to low-carbon transport for India', date: 'November 2026', dateTime: '2026-11' },
  { link: '/v4/news-events#2026-09-nzx-princeton', src: '/assets/photos/03_Launch_Jul2024_photo1_room.jpg', alt: '', category: 'Workshops & Events', title: 'NZII presents its development-compatible approach at Princeton’s NZx workshop', date: 'September 2026', dateTime: '2026-09' },
  { link: '/v4/news-events#2026-04-icef-report', src: '/assets/photos/12_Industry_Dec2024_photo1_room.jpg', alt: '', category: 'Research & Publications', title: 'NZII researchers lead the opening chapter of the ICEF report', date: 'April 2026', dateTime: '2026-04' },
];
