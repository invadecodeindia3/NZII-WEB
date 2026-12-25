/**
 * V4 'Insights': articles based on NZII's research papers, from ../data/insights.js.
 * Shares the Publications page's look (each article is a card like a publication entry).
 */
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { usePageTitle, usePrototypeBehaviours } from '../hooks/usePrototypeBehaviours';
import { useDraftMotion } from '../hooks/pageMotions';
import { INSIGHTS } from '../data/insights';
import { resolveFile, useCms } from '../cms/cms';
import '../styles/draft.css';
import '../styles/publications.css';

const Out = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
);

export const InsightsPage = () => {
  const root = useRef(null);
  usePrototypeBehaviours(root);
  useDraftMotion(root);
  const { t, list } = useCms();
  usePageTitle(t('insights.page.browserTitle', 'Insights | Net Zero India Initiative'));
  // an article is a PDF uploaded to Sanity or a web address
  const items = [...list('insights.items', INSIGHTS)].map((a) => ({ ...a, link: resolveFile(a.file, a.link) })).filter((a) => a.link).sort((a, b) => String(b.ym).localeCompare(String(a.ym)));

  return (
    <main id="content" ref={root}>
      <div className="container page">
        <section className="hero" id="overview">
          <div className="hero-text">
            <h1>{t('insights.hero.title', 'Insights')}</h1>
            <hr className="rule" />
            <p className="lead">{t('insights.hero.lead', 'Articles based on the Net Zero India Initiative’s research papers. For the papers themselves, see')} <Link className="link" to="/v4/publications">{t('insights.hero.publicationsLink', 'Publications')}</Link>.</p>
          </div>
        </section>

        {items.length === 0 ? (
          <p className="empty">{t('insights.labels.empty', 'The first articles will be published here soon.')}</p>
        ) : (
          <section className="pub-group" aria-label="Articles">
            <ol className="pub-list">
              {items.map((a) => (
                <li key={a.title} className="pub">
                  <span className="pub-type">{t('insights.labels.article', 'Article')}</span>
                  <div className="pub-body">
                    <h3><a href={a.link} target="_blank" rel="noopener">{a.title}<span className="sr-only"> (opens in a new tab)</span></a></h3>
                    <p className="pub-venue">{a.date}</p>
                    {a.authors && <p className="pub-authors">{a.authors}</p>}
                    {a.summary && <p className="pub-note">{a.summary}</p>}
                    <p className="pub-links">
                      <a href={a.link} target="_blank" rel="noopener">{t('insights.labels.readArticle', 'Read the article')} <Out /><span className="sr-only"> (opens in a new tab)</span></a>
                      {a.paper && <a href={a.paper} target="_blank" rel="noopener">{t('insights.labels.readPaper', 'Read the paper')} <Out /><span className="sr-only"> (opens in a new tab)</span></a>}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </main>
  );
};
