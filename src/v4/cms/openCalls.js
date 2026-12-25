/**
 * The open calls: Sanity's (Open Calls site → The round and its calls) when it has them, otherwise the shared list
 * in public/open-calls/calls.js. The Open Calls microsite reads the same Sanity document (public/open-calls/cms.js).
 *
 * Sanity can't keep a list inside a list, so a call's indicative scope is kept there as items { title, text, subItems };
 * here it becomes the [title, text, [[title, text], …]] the code has always used.
 */
import { useMemo } from 'react';
import { resolveFile, useCms } from './cms';
import { SHARED_CALLS } from '../data/sharedCalls';

const docOf = (d) => {
  if (!d) return d;
  const url = resolveFile(d.file, d.url);
  return url ? { url, pages: d.pages, kb: d.kb } : null;
};

export const callFromSanity = (c) => ({
  ...c,
  scope: Array.isArray(c.scope)
    ? c.scope.map((s) => [s.title, s.text].concat(Array.isArray(s.subItems) && s.subItems.length ? [s.subItems.map((x) => [x.title, x.text])] : []))
    : c.scope,
  doc: docOf(c.doc),
});

// the round as the code has it, from the Sanity document `page-openCalls` (or null when Sanity has no calls)
export const roundFromSanity = (doc) => {
  const r = doc && doc.round;
  if (!r || !Array.isArray(r.calls) || !r.calls.length) return null;
  return {
    round: r.name,
    deadline: r.deadline || null,
    decision: r.decision || null,
    eoi: r.eoi || null,
    commonDoc: docOf(r.commonDoc),
    guidelinesDoc: docOf(r.guidelinesDoc),
    collaboration: r.collaboration,
    howToApply: r.howToApply,
    calls: r.calls.map(callFromSanity),
  };
};

const callDeadline = (OC, c) => (c && c.deadline) || OC.deadline || null;
const callOpen = (OC, c) => {
  if (c && c.status === 'closed') return false;
  if (c && c.status === 'open') return true;
  const dl = callDeadline(OC, c);
  return !dl || Math.ceil((new Date(dl) - new Date()) / 86400000) >= 0;
};

/** { OPEN_CALLS, OPEN_CALLS_DATA }: the same shapes as data/people.js and data/openCalls.js, from Sanity when it has them */
export const useOpenCalls = () => {
  const { docs } = useCms();
  return useMemo(() => {
    const OC = roundFromSanity(docs['page-openCalls']) || SHARED_CALLS;
    const calls = (OC.calls || []).map((c) => ({
      id: c.id, no: c.no, theme: c.theme, title: c.title, lead: c.lead || 'To be assigned', stay: c.monthsLabel || '3 to 12 months',
      openTopic: !!c.openTopic, doc: c.doc, deadline: callDeadline(OC, c), open: callOpen(OC, c),
    }));
    const OPEN_CALLS = { round: OC.round, deadline: OC.deadline, eoi: OC.eoi, calls, guidelinesDoc: OC.guidelinesDoc, commonDoc: OC.commonDoc };
    const OPEN_CALLS_DATA = {
      programme: 'NZII Research Frontiers Network',
      site: '/open-calls/index.html',
      lastDate: (calls.filter((c) => c.open).map((c) => c.deadline).filter(Boolean).sort()[0] || '').slice(0, 10) || null,
      shortlisting: OC.decision || null,
      themes: calls.map((c) => ({ id: c.id, no: c.no, open: c.open, title: c.title })),
    };
    return { OPEN_CALLS, OPEN_CALLS_DATA };
  }, [docs]);
};
