/**
 * V4 placeholder page used for Research, Publications and Contact, exactly as in the NZII Version 2 prototype
 * (NZII_Research_Page.html and friends): the copy for these pages has not been written yet.
 */
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { usePageTitle, usePrototypeBehaviours } from '../hooks/usePrototypeBehaviours';
import { useDraftMotion } from '../hooks/pageMotions';
import '../styles/draft.css';

// `links`: optional buttons under the text (the Research page links to Publications and Insights, NZII 23 Dec 2026)
export const DraftPage = ({ name, links = [] }) => {
  const root = useRef(null);
  usePrototypeBehaviours(root);
  useDraftMotion(root);
  usePageTitle(`${name} (draft) | Net Zero India Initiative`);
  return (
    <main id="content" ref={root}>
        <div className="container page">
          <section className="hero" id="overview">
            <div className="hero-text">
              <span className="label">Draft</span>
              <h1>{name}</h1>
              <hr className="rule" />
              <p className="lead">This page is in progress. Content to follow.</p>
              {links.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
                  {links.map((l, i) => (
                    <Link key={l.to} className={i === 0 ? 'btn' : 'btn line'} to={l.to}>{l.label} <span className="ar" aria-hidden="true">→</span></Link>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
    </main>
  );
};
