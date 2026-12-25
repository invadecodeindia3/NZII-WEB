/**
 * V4 'Collaborate with us' — the NZII Research Frontiers Network: who can apply, the calls, the collaborators.
 * Built from the NZII Version 2 prototype (NZII_People_Page.html), with the wording of the Open Call General
 * Guidelines (Nov 2026) and the structure of the team's reference version. Calls and dates live in ../data/people.js.
 */
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGame } from '../../context/GameContext';
import { OPEN_CALLS_SITE } from '../data/people';
import { Pic, useCms } from '../cms/cms';
import { usePeople } from '../cms/lists';
import { useOpenCalls } from '../cms/openCalls';
import { usePageTitle } from '../hooks/usePrototypeBehaviours';
import { useCollabMotion } from '../hooks/pageMotions';
import { CollabNetwork } from '../components/CollabNetwork';
import { Highlights } from '../components/Highlights';
import '../styles/collaborate.css';
import '../styles/collab-extras.css';

// An icon and a brand colour for each call's theme
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round' };
const THEME_LOOK = {
  employment: { c: 'var(--coral)', icon: <><circle cx="9" cy="8" r="3.2" /><path d="M2.8 20c.4-3.6 2.9-5.6 6.2-5.6s5.8 2 6.2 5.6" /><circle cx="17.2" cy="9.2" r="2.4" /><path d="M17.4 14.2c2.2.3 3.6 1.9 3.9 4.3" /></> },
  biodiversity: { c: 'var(--lime)', icon: <><path d="M5 19c0-8 5-13 14-14 0 9-5 14-14 14z" /><path d="M5 19c3-4.5 6-7.5 10-10" /></> },
  capital: { c: 'var(--teal)', icon: <><path d="M3 20h18" /><path d="M6 20v-5M11 20v-9M16 20v-6" /><path d="M5 9l5-4 4 3 6-5" /><path d="M16.5 3H20v3.5" /></> },
  equity: { c: 'var(--teal)', icon: <><path d="M12 4v16M6 20h12" /><path d="M4 8h16" /><path d="M6 8l-3 6a3 3 0 0 0 6 0zM18 8l-3 6a3 3 0 0 0 6 0z" /></> },
  'open-topic': { c: 'var(--navy)', icon: <><circle cx="12" cy="12" r="8.5" /><path d="M12 8v8M8 12h8" /></> },
  open: { c: 'var(--navy)', icon: <><circle cx="12" cy="12" r="8.5" /><path d="M12 8v8M8 12h8" /></> },
  'agent-based': { c: 'var(--pink)', icon: <><circle cx="12" cy="5" r="2.3" /><circle cx="5" cy="18" r="2.3" /><circle cx="19" cy="18" r="2.3" /><circle cx="12" cy="13" r="1.7" /><path d="M12 7.3v4M10.6 14.1 6.5 16.5M13.4 14.1l4.1 2.4" /></> },
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Live until a deadline is set; then "Closing soon" in the last 14 days and "Closed" after it.
const roundStatus = (deadline, t) => {
  const L = { live: t('collaborate.round.live', 'Live'), tbc: t('collaborate.round.toBeConfirmed', 'To be confirmed'), closed: t('collaborate.round.closed', 'Closed'), soon: t('collaborate.round.closingSoon', 'Closing soon'), left: t('collaborate.round.daysLeft', 'days left') };
  if (!deadline) return { cls: 's-open', label: L.live, due: L.tbc, tbc: true };
  const [y, m, d] = deadline.slice(0, 10).split('-').map(Number);
  const date = `${d} ${MONTHS[m - 1]} ${y}`;
  const days = Math.ceil((new Date(deadline) - new Date()) / 86400000);
  if (days < 0) return { cls: 's-closed', label: L.closed, due: date };
  return { cls: days <= 14 ? 's-closing' : 's-open', label: days <= 14 ? L.soon : L.live, due: `${date} · ${days} ${L.left}` };
};

// Small cluster of brand dots in the corner of the photograph, denser towards the corner.
const drawCluster = (svg) => {
  const ns = 'http://www.w3.org/2000/svg';
  const palette = ['#2b9d8f', '#a7c957', '#e76f51', '#f28482'];
  const bg = getComputedStyle(svg).getPropertyValue('--bg').trim() || '#fffcf6';
  while (svg.firstChild) svg.removeChild(svg.firstChild);
  let seed = 11;
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  for (let y = 0; y < 5; y++) {
    for (let x = 0; x < 7; x++) {
      const d = (x + y) / 10;
      if (rnd() > d) continue;
      const c = document.createElementNS(ns, 'circle');
      c.setAttribute('cx', 8 + x * 17);
      c.setAttribute('cy', 8 + y * 18);
      c.setAttribute('r', (1.5 + d * 5 * rnd()).toFixed(1));
      c.setAttribute('fill', d > 0.75 ? bg : palette[Math.floor(rnd() * palette.length)]);
      if (d <= 0.75) {
        c.setAttribute('class', 'pl');
        c.style.setProperty('--dl', (6 - x + (4 - y)) * 0.22 + 's');
      }
      svg.appendChild(c);
    }
  }
};

export const CollaboratePage = () => {
  const cluster = useRef(null);
  const root = useRef(null);
  useCollabMotion(root);
  const { t } = useCms();
  const { COLLABORATORS } = usePeople();
  const { OPEN_CALLS } = useOpenCalls();
  usePageTitle(t('collaborate.page.browserTitle', 'Collaborate with us | Net Zero India Initiative'));
  const { displayMode } = useGame();
  // the round: open while any call is open; its date is the nearest deadline among the open calls
  const openCalls = OPEN_CALLS.calls.filter((c) => c.open);
  const nextDl = openCalls.map((c) => c.deadline).filter(Boolean).sort()[0] || (openCalls.length ? null : OPEN_CALLS.calls.map((c) => c.deadline).filter(Boolean).sort().pop());
  const status = openCalls.length ? roundStatus(nextDl, t) : { ...roundStatus(nextDl || '1970-01-01', t), cls: 's-closed', label: t('collaborate.round.closed', 'Closed'), due: nextDl ? roundStatus(nextDl, t).due : t('collaborate.round.closed', 'Closed') };
  const nThemes = OPEN_CALLS.calls.filter((c) => !c.openTopic).length;
  const hasOpen = nThemes < OPEN_CALLS.calls.length;

  useEffect(() => {
    if (cluster.current) drawCluster(cluster.current);
  }, [displayMode]);

  return (
    <main id="content" ref={root}>
        <div className="container page">
          <Highlights />
          <section className="oc-start" id="open-calls">
            <div className="oc-head">
              <h1>{t('collaborate.intro.title', 'NZII Research Frontiers\u00a0Network')}</h1>
              <hr className="rule" />
              <p className="lead">{t('collaborate.intro.text1', 'The Net Zero India Initiative (NZII) Research Frontiers Network pairs academic collaborators with IIT Delhi faculty to co-develop open data, models and tools for India’s net-zero transition. It is one of the Research Frontier Networks (RFNs) supported by the Schmidt Sciences Climate\u00a0Center.')}</p>
              <p className="lead">{t('collaborate.intro.text2', 'Each invited academic collaborator is paired with a named faculty member at IIT Delhi. Together, they define the research scope, methodology and deliverables, and jointly guide a researcher funded by NZII. You can respond to one of the thematic calls or propose your own\u00a0topic.')}</p>
              <div className="oc-by">
                <span className="ww-chip"><Pic k="collaborate.intro.logo1" src="/assets/logos/spp-iit-delhi.png" alt="School of Public Policy, IIT Delhi" width="455" height="120" /></span>
                <span className="ww-chip"><Pic k="collaborate.intro.logo2" src="/assets/logos/schmidt-sciences.svg" alt="Schmidt Sciences" width="160" height="50" /></span>
              </div>
            </div>

            <aside className="home-side oc-side" aria-label="Current round">
              <div className="panel feature" id="feature">
                <div className="call-top">
                  <span className={`st ${status.cls}`}>{status.label}</span>
                  <b className="round">{OPEN_CALLS.round}</b>
                </div>
                <dl className="facts-mini">
                  <div className="fm-wide"><dt>{t('collaborate.round.themesLabel', 'Open themes')}</dt><dd>{nThemes} {nThemes === 1 ? t('collaborate.round.thematicCall', 'thematic call') : t('collaborate.round.thematicCalls', 'thematic calls')}{hasOpen ? ` ${t('collaborate.round.andOpenTopic', 'and an open topic')}` : ''}</dd></div>
                  <div><dt>{openCalls.length && openCalls.length < OPEN_CALLS.calls.length ? t('collaborate.round.nextDeadline', 'Next deadline') : t('collaborate.round.lastDate', 'Last date')}</dt><dd className={status.tbc ? 'tbc' : undefined}>{status.due}</dd></div>
                  <div className="fm-wide"><dt>{t('collaborate.round.whoLabel', 'Who can apply')}</dt><dd>{t('collaborate.round.whoText', 'Faculty members or research scientists, at least five years after their PhD, individually or as a group.')}</dd></div>
                </dl>
                <a className="btn" href={OPEN_CALLS_SITE} target="_blank" rel="noopener">
                  {t('collaborate.round.button', 'Explore the network')} <span className="ar" aria-hidden="true">↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <a className="go" href={`${OPEN_CALLS_SITE}#guidelines`} target="_blank" rel="noopener">
                  {t('collaborate.round.howToApply', 'How to apply')} <span className="ar" aria-hidden="true">→</span><span className="sr-only"> (opens in a new tab)</span>
                </a>
                <a className="go" href={`${OPEN_CALLS_SITE}#apply`} target="_blank" rel="noopener">
                  {t('collaborate.round.eoiForm', 'Expression of Interest (EOI) form')} <span className="ar" aria-hidden="true">→</span><span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
              <CollabNetwork people={COLLABORATORS} />
            </aside>

            <ul className="tiles" id="theme-list">
              {OPEN_CALLS.calls.map((c) => (
                <li key={c.id} className={`tile${c.openTopic ? ' tile-open' : ''}${c.open ? '' : ' is-closed'}`} style={{ '--tc': (THEME_LOOK[c.id] || THEME_LOOK.capital).c }}>
                  <a href={`${OPEN_CALLS_SITE}#call-${c.id}`} target="_blank" rel="noopener">
                    <span className="tile-top">
                      <span className="tile-ic" aria-hidden="true"><svg viewBox="0 0 24 24" {...stroke}>{(THEME_LOOK[c.id] || THEME_LOOK.capital).icon}</svg></span>
                      <span className="call-no">{t('collaborate.calls.callWord', 'Call')} {c.no} · {c.theme}{!c.open && <span className="tile-closed"> · {t('collaborate.round.closed', 'Closed')}</span>}</span>
                    </span>
                    <b>{c.title}</b>
                    <span className="tile-meta">{c.openTopic ? t('collaborate.calls.openTopicText', 'Your own research question, on any subject that aligns with NZII’s objectives') : `${t('collaborate.calls.leadLabel', 'NZII Academic Lead:')} ${c.lead}`}</span>
                    <span className="tile-go" aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section className="ww-meet" aria-labelledby="h-meet">
            {/* Placeholder photograph (to be reviewed with the imagery guidelines) */}
            <figure className="ww-photo">
              <Pic
                k="collaborate.collaborators.photo"
                src="/assets/photos/who/collab-agri-speaker.jpg"
                sm="/assets/photos/who/collab-agri-speaker-sm.jpg"
                widths={[500, 1000]}
                sizes="(max-width:900px) 92vw, 45vw"
                width="1000"
                height="1000"
                alt="A researcher speaks at an NZII workshop on agriculture, IIT Delhi, December 2024"
                loading="lazy"
              />
              <svg ref={cluster} className="cluster" viewBox="0 0 120 90" aria-hidden="true" />
            </figure>
            <div className="ww-meet-txt">
              <h2 id="h-meet">{t('collaborate.collaborators.title', 'Meet the collaborators')}</h2>
              <p className="lead ww-meet-p">{t('collaborate.collaborators.text', 'The Net Zero India Initiative brings together researchers and institutions across energy systems, public policy, land, development, and related fields to build a rigorous, India-specific understanding of the\u00a0transition.')}</p>
              <span className="ww-faces">
                {COLLABORATORS.map((p) => <img key={p.key} src={p.photo} alt={p.name} loading="lazy" />)}
              </span>
              <Link className="btn line" to="/v4/who-we-are#partners-and-collaborators">{t('collaborate.collaborators.button', 'Collaborators')} <span className="ar" aria-hidden="true">→</span></Link>
            </div>
          </section>

          <section className="oc-ask" aria-labelledby="h-ask">
            <div>
              <h2 id="h-ask">{t('collaborate.question.title', 'Still have a question?')}</h2>
              <p className="lead">{t('collaborate.question.textBefore', 'Write to Ashwini Mudgal at')} <a href={`mailto:${t('collaborate.question.email', 'ashwinim.cstaff@iitd.ac.in')}`}>{t('collaborate.question.email', 'ashwinim.cstaff@iitd.ac.in')}</a>{t('collaborate.question.textMiddle', ', or read the')} <a href={`${OPEN_CALLS_SITE}#faqs`} target="_blank" rel="noopener">{t('collaborate.question.faqsLink', 'FAQs')}<span className="sr-only"> (opens in a new tab)</span></a>.</p>
            </div>
            {OPEN_CALLS.eoi ? (
              <a className="btn" href={OPEN_CALLS.eoi} target="_blank" rel="noopener">{t('collaborate.question.submitEoi', 'Submit Expression of Interest')} <span className="ar" aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
            ) : (
              <a className="btn" href={`${OPEN_CALLS_SITE}#guidelines`} target="_blank" rel="noopener">{t('collaborate.question.howToSubmit', 'How to submit an expression of interest')} <span className="ar" aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
            )}
            <a className="btn line" href={`${OPEN_CALLS_SITE}#apply`} target="_blank" rel="noopener">{t('collaborate.question.fillForm', 'Fill in the EOI form')} <span className="ar" aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
          </section>
        </div>
    </main>
  );
};
