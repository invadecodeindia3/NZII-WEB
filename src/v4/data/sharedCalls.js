// The open calls come from one shared list, public/open-calls/calls.js, which the Open Calls microsite also reads.
// index.html loads it before the app, so it is ready here. Edit the calls there, not in this folder.
const OC = (typeof window !== 'undefined' && window.NZII_OPEN_CALLS) || { calls: [] };

export const SHARED_CALLS = OC;
