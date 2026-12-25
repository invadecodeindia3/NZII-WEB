import React from 'react';
import { Link } from 'react-router-dom';
import { OPEN_CALLS_SITE } from '../data/people';
import { useOpenCalls } from '../cms/openCalls';
import { useCms } from '../cms/cms';
import { useUpcoming } from '../cms/lists';
import '../styles/highlights.css';

const Arrow = () => (
  <svg className="hl-ar" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

/** The upcoming event and the open calls, side by side, on the pages people land on. */
export const Highlights = () => {
  const { t } = useCms();
  const up = useUpcoming();
  const { OPEN_CALLS } = useOpenCalls();
  return (
    <aside className={`hl-band${up.active ? '' : ' one'}`} aria-label="Upcoming event and open calls">
      {up.active && (
        <Link className="hl-item up" to={up.to}>
          <span className="hl-tag">{t('site.highlights.upcomingLabel', 'Upcoming event')}</span>
          <b>{up.title}</b>
          <span className="hl-when">{up.when} · {up.where}</span>
          <Arrow />
        </Link>
      )}
      <a className="hl-item live" href={OPEN_CALLS_SITE} target="_blank" rel="noopener">
        <span className="hl-tag"><i aria-hidden="true" />{t('site.highlights.openCallsLabel', 'Open calls · Live')}</span>
        <b>{OPEN_CALLS.round}{t('site.highlights.openCallsTitle', ': calls for research collaboration at IIT\u00a0Delhi')}</b>
        <span className="hl-when">{t('site.highlights.openCallsText', 'IIT Delhi – Schmidt Sciences Open Calls')}</span>
        <Arrow />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </aside>
  );
};
