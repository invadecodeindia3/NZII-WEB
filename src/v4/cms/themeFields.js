// The colours NZII can change in Sanity (Whole site → Colours and background): [field, CSS variables it sets,
// the design's own value, its title in the Studio]. Read by Theme.jsx, public/open-calls/cms.js and cms:extract.
export const BRAND = [
  ['teal', ['--teal'], '#2b9d8f', 'Teal (main brand colour)'],
  ['tealDark', ['--teal-dark', '--accent'], '#207d72', 'Dark teal (links, highlights)'],
  ['coral', ['--coral'], '#e76f51', 'Coral'],
  ['lime', ['--lime'], '#a7c957', 'Lime'],
  ['pink', ['--pink'], '#f28482', 'Pink'],
  ['navy', ['--navy'], '#1d3658', 'Navy'],
];
export const LIGHT = [
  ['background', ['--bg', '--cream', '--band', '--menu-bg'], '#fffcf6', 'Page background'],
  ['cards', ['--surface'], '#ffffff', 'Cards and boxes'],
  ['text', ['--ink', '--ft-ink', '--pill-ink'], '#1d3658', 'Text'],
  ['textSoft', ['--ink-2'], '#55657a', 'Softer text'],
  ['lines', ['--line'], '#e6e3da', 'Lines and borders'],
  ['buttons', ['--btn-bg'], '#1d3658', 'Buttons'],
  ['footerBackground', ['--ft-bg'], '#fffcf6', 'Footer background'],
];
export const DARK = [
  ['darkBackground', ['--bg', '--band', '--menu-bg', '--ft-bg'], '#14243a', 'Page background'],
  ['darkCards', ['--surface'], '#1a2e48', 'Cards and boxes'],
  ['darkText', ['--ink', '--ft-ink'], '#fffcf6', 'Text'],
  ['darkTextSoft', ['--ink-2'], '#b3c0d0', 'Softer text'],
  ['darkLines', ['--line'], '#2b4363', 'Lines and borders'],
];
