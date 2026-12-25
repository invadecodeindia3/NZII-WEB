// Lists on the 'Who we are' page. Sanity has the same lists (Who we are page → Principles, Team photos, Funders);
// what is here shows until Sanity has them, and whenever Sanity can't be reached.

export const PRINCIPLES = [
  { c: 'teal', title: 'Rigorous', text: 'Research designed to withstand scrutiny.' },
  { c: 'lime', title: 'Independent', text: 'NZII does not advocate for a predetermined pathway.' },
  { c: 'coral', title: 'Collaborative', text: 'We work across institutions, disciplines and stakeholder groups.' },
  { c: 'pink', title: 'Open', text: 'We aim to make research, methods, models and data increasingly accessible.' },
];

// Placeholder photographs from NZII convenings (to be reviewed with the imagery guidelines).
const W = '/assets/photos/who';
export const STRIP = [
  { src: `${W}/strip-launch-22.jpg`, sm: `${W}/strip-launch-22-sm.jpg`, alt: 'Participants at the launch of the Net Zero India Initiative, IIT Delhi, July 2024' },
  { src: `${W}/strip-launch-16.jpg`, sm: `${W}/strip-launch-16-sm.jpg`, alt: 'Discussion at the launch of the Net Zero India Initiative, IIT Delhi, July 2024' },
  { src: `${W}/strip-agri-05.jpg`, sm: `${W}/strip-agri-05-sm.jpg`, alt: 'An NZII workshop on agriculture, IIT Delhi, December 2024' },
  { src: `${W}/strip-launch-04.jpg`, sm: `${W}/strip-launch-04-sm.jpg`, alt: 'Participants listening at the launch of the Net Zero India Initiative, IIT Delhi, July 2024' },
];

// the other funders, as tiles under Schmidt Sciences
export const FUNDER_TILES = [
  { logo: '/assets/logos/giving-green.webp', name: 'Giving Green' },
  { logo: '/assets/logos/princeton-university.png', name: 'Princeton University' },
];
