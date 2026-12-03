// The open calls come from one shared list, public/open-calls/calls.js, which the Open Calls microsite also reads.
// index.html loads it before the app, so it is ready here. Edit the calls there, not in this folder.
const OC = (typeof window !== 'undefined' && window.NZII_OPEN_CALLS) || { calls: [] };

export const SHARED_CALLS = OC;

// A call's own deadline (or the round's) and whether it is still open. `status: 'closed'` closes a call early,
// 'open' keeps it open; otherwise it closes after its deadline. Same rules as the microsite.
export const callDeadline = (c) => (c && c.deadline) || OC.deadline || null;
export const callOpen = (c) => {
  if (c && c.status === 'closed') return false;
  if (c && c.status === 'open') return true;
  const dl = callDeadline(c);
  return !dl || Math.ceil((new Date(dl) - new Date()) / 86400000) >= 0;
};
