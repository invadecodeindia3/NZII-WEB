// The Home page pop-up reads this. The calls and dates come from the shared list in public/open-calls/calls.js
// (see ./sharedCalls.js), so a call added there shows up here too.
// - The pop-up shows while at least one call is open and the last date has not passed; it says
//   "Closing soon" in the last 14 days and hides itself after the last date.
import { SHARED_CALLS } from './sharedCalls';

export const OPEN_CALLS_DATA = {
  programme: 'NZII Research Frontiers Network',
  site: '/open-calls/index.html',
  lastDate: SHARED_CALLS.deadline ? String(SHARED_CALLS.deadline).slice(0, 10) : null,
  shortlisting: SHARED_CALLS.decision || null,
  themes: SHARED_CALLS.calls.map((c) => ({ id: c.id, no: c.no, open: c.open !== false, title: c.title })),
};
