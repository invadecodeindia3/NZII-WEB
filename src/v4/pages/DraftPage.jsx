/**
 * V4 placeholder page used for Research, Publications and Contact, exactly as in the NZII Version 2 prototype
 * (NZII_Research_Page.html and friends): the copy for these pages has not been written yet.
 */
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { usePageTitle, usePrototypeBehaviours } from '../hooks/usePrototypeBehaviours';
import { useDraftMotion } from '../hooks/pageMotions';
import { useCms } from '../cms/cms';
import '../styles/draft.css';

// the words of each draft page, from Sanity (Research page, Contact page)
const WORDS = {
  Research: (t) => ({
    label: t('research.hero.label', 'Draft'),
    title: t('research.hero.title', 'Research'),
    lead: t('research.hero.lead', 'This page is in progress. Content to follow.'),
    button1: t('research.hero.button1', 'See our publications'),
    button2: t('research.hero.button2', 'Read our insights'),
    browserTitle: t('research.page.browserTitle', 'Research (draft) | Net Zero India Initiative'),
  }),
  Contact: (t) => ({
    label: t('contact.hero.label', 'Draft'),
    title: t('contact.hero.title', 'Contact'),
    lead: t('contact.hero.lead', 'This page is in progress. Content to follow.'),
    browserTitle: t('contact.page.browserTitle', 'Contact (draft) | Net Zero India Initiative'),
  }),
};

// `links`: optional buttons under the text (the Research page links to Publications and Insights, NZII 23 Dec 2026)
export const DraftPage = ({ name, links = [] }) => {
  const root = useRef(null);
  usePrototypeBehaviours(root);
  useDraftMotion(root);
  const { t } = useCms();
  const w = (WORDS[name] || (() => ({ label: 'Draft', title: name, lead: 'This page is in progress. Content to follow.' })))(t);
  usePageTitle(w.browserTitle || `${w.title} (draft) | Net Zero India Initiative`);
  return (
    <main id="content" ref={root}>
        <div className="container page">
          <section className="hero" id="overview">
            <div className="hero-text">
              <span className="label">{w.label}</span>
              <h1>{w.title}</h1>
              <hr className="rule" />
              <p className="lead">{w.lead}</p>
              {links.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
                  {links.map((l, i) => (
                    <Link key={l.to} className={i === 0 ? 'btn' : 'btn line'} to={l.to}>{w[`button${i + 1}`] || l.label} <span className="ar" aria-hidden="true">→</span></Link>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
    </main>
  );
};
