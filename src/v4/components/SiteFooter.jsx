/** V4 site footer, as in the NZII Version 2 prototype. */
import React from 'react';
import { Link } from 'react-router-dom';
import { useCms } from '../cms/cms';

export const SiteFooter = () => {
  const { t, url, img } = useCms();
  const LINKS = [
    { to: '/v4/who-we-are', label: t('site.footer.linkWhoWeAre', 'Who we are') },
    { to: '/v4/research', label: t('site.footer.linkResearch', 'Research') },
    { to: '/v4/publications', label: t('site.footer.linkPublications', 'Publications') },
    { to: '/v4/insights', label: t('site.footer.linkInsights', 'Insights') },
    { to: '/v4/news-events', label: t('site.footer.linkNews', 'News & Events') },
    { to: '/v4/collaborate', label: t('site.footer.linkCollaborate', 'Collaborate with us') },
    { to: '/v4/contact', label: t('site.footer.linkContact', 'Contact') },
  ];
  const logoL = img('site.header.logo', '/assets/logos/nzii-logo-colour.svg', 'Net Zero India Initiative');
  const logoD = img('site.header.logoDark', '/assets/logos/nzii-logo-pale-yellow.svg', 'Net Zero India Initiative');
  return (
  <footer className="site-footer">
    <div className="ft-top">
      <div className="ft-brand">
        <Link to="/v4" style={{ display: 'inline-flex' }}>
          <img className="logo-l" alt={logoL.alt} src={logoL.src} width="1497" height="692" loading="lazy" />
          <img className="logo-d" alt={logoD.alt} src={logoD.src} width="1497" height="692" loading="lazy" />
        </Link>
        <p>{t('site.footer.about', 'The Net Zero India Initiative brings together research, modelling and diverse expertise to understand the pathways India could take, and their implications for development, people and the\u00a0environment.')}</p>
        <Link className="ft-cta" to="/v4/research">
          {t('site.footer.button', 'Explore our research')}{' '}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg>
        </Link>
      </div>
      <nav className="ft-nav" aria-label="Footer navigation">
        {LINKS.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}
        {/* NZII is led by IIT Delhi's School of Public Policy (tracker, 9 Dec 2026) */}
        <a href={url('site.footer.sppLink', 'https://spp.iitd.ac.in')} target="_blank" rel="noopener">{t('site.footer.spp', 'School of Public Policy, IIT Delhi')} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
      </nav>
    </div>
    <div className="ft-bottom">
      <span>{t('site.footer.bottomLeft', 'Net Zero India Initiative · Research, pathways and evidence')}</span>
      <span>{t('site.footer.bottomRight', 'Made for curiosity, grounded in evidence.')}</span>
    </div>
  </footer>
  );
};
