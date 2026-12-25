/**
 * V4 'Who we are' — one page with four parts: About NZII, NZII team, Collaborators and Funders.
 * Built from the NZII Version 2 prototype (NZII_Who_We_Are_Page.html). Names and links live in ../data/people.js.
 */
import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CollaboratorCards } from '../components/CollaboratorCards';
import { PeopleIndiaMap } from '../components/PeopleIndiaMap';
import { useWhoMotion } from '../hooks/useWhoMotion';
import { ProfileLinks, TeamMember } from '../components/PeopleBits';
import { goToAnchor, spotlight } from '../utils/dom';
import { OPEN_CALLS_SITE, personId } from '../data/people';
import { FUNDER_TILES, PRINCIPLES, STRIP } from '../data/who';
import { srcSetOf, useCms } from '../cms/cms';
import { photo, picSrc, usePeople } from '../cms/lists';
import { usePageTitle } from '../hooks/usePrototypeBehaviours';
import { Highlights } from '../components/Highlights';
import '../styles/who-we-are.css';
import '../styles/who-motion.css';

export const WhoWeArePage = () => {
  const root = useRef(null);
  useWhoMotion(root);
  const { t, img, list } = useCms();
  const { ADMIN, COLLABORATORS, CORE_PARTNERS, PAST, PIS, RESEARCHERS } = usePeople();
  usePageTitle(t('who.page.browserTitle', 'Who we are | Net Zero India Initiative'));
  const { hash, key } = useLocation();

  // A link to a section (#funders) or a person (#person-…) scrolls there; a person is highlighted.
  useEffect(() => {
    if (!hash) return undefined;
    const id = decodeURIComponent(hash.slice(1));
    const t = setTimeout(() => {
      const isPerson = id.startsWith('person-');
      goToAnchor(id, { flash: isPerson, block: isPerson ? 'center' : 'start' });
    }, 60);
    return () => clearTimeout(t);
  }, [hash, key]);

  const schmidt = img('who.funders.mainLogo', '/assets/logos/schmidt-sciences.svg', 'Schmidt Sciences');

  return (
    <main id="content" ref={root}>
        <div className="container page">
          <Highlights />
          <div className="ww-part" id="about-nzii">
            <section className="hero" id="overview">
              <div className="hero-text">
                <h1>{t('who.about.title', 'The people behind the')} <span className="teal">{t('who.about.titleTeal', 'Net Zero India Initiative')}</span></h1>
                <hr className="rule" />
                <p className="lead">{t('who.about.text1', 'The Net Zero India Initiative is a research initiative led by the School of Public Policy, IIT Delhi, aimed at building rigorous, spatially detailed, and accessible evidence that can inform policy and enable more inclusive conversations about India’s\u00a0transition.')}</p>
                <p className="lead">{t('who.about.text2', 'Started in 2024, the NZII comprises a diverse team of more than 30 researchers across 4\u00a0institutions.')}</p>
                <p className="lead">{t('who.about.text3', 'We are continuously building collaborations to further this work across disciplinary boundaries.')}</p>
              </div>
              <PeopleIndiaMap />
            </section>

            <section className="section" id="principles">
              <h2>{t('who.principles.title', 'Our principles')}</h2>
              <ul className="p2">
                {list('who.principles.items', PRINCIPLES).map((p) => (
                  <li key={p.title} style={{ '--c': `var(--${p.c})` }}><b>{p.title}</b><span>{p.text}</span></li>
                ))}
              </ul>
            </section>
          </div>

          <section className="ww-part" id="iit-delhi-team" aria-label="NZII team">
            <div className="hero ww-sub">
              <div className="hero-text">
                <h2 className="ww-h">{t('who.team.title', 'NZII team')}</h2>
                <hr className="rule" />
                <p className="lead">{t('who.team.lead', 'A multidisciplinary team for a multidimensional\u00a0challenge.')}</p>
              </div>
            </div>

            <section className="section" id="team">
              <h3 className="ww-subh">{t('who.team.leadershipTitle', 'NZII Leadership')}</h3>
              <ul className="pis big ww-pis">
                {PIS.map((pi) => (
                  <li key={pi.name} className="card" id={personId(pi.name)} onPointerMove={spotlight}>
                    <img className="photo" src={pi.photo} alt="" loading="lazy" />
                    <span className="pi-txt">
                      <b>{pi.name}</b>
                      <span className="label">{t('who.team.piRole', 'Principal Investigator')}</span>
                      <span className="muted">{t('who.team.piInstitution', 'IIT\u00a0Delhi')}</span>
                      <ProfileLinks person={pi} />
                    </span>
                  </li>
                ))}
              </ul>

              <div className="team" id="iitd-team">
                <h3 className="ww-subh">{t('who.team.iitdTitle', 'IIT Delhi')}</h3>
                <div className="team-cols">
                  <div className="team-col research">
                    <h4 className="th">{t('who.team.researchersTitle', 'Researchers')}<span className="th-n" aria-label={`${RESEARCHERS.length} people`}>{RESEARCHERS.length}</span></h4>
                    <ul className="team-list cols-3">
                      {RESEARCHERS.map((p) => <TeamMember key={p.name} person={p} />)}
                    </ul>
                  </div>
                  <div className="team-col admin">
                    <h4 className="th">{t('who.team.adminTitle', 'Admin and Communications team')}<span className="th-n" aria-label={`${ADMIN.length} people`}>{ADMIN.length}</span></h4>
                    <ul className="team-list cols-1">
                      {ADMIN.map((p) => <TeamMember key={p.name} person={p} />)}
                    </ul>
                  </div>
                </div>
                <details className="past">
                  <summary>{t('who.team.pastTitle', 'Past researchers and collaborators')}</summary>
                  <ul className="team-list cols-4">
                    {PAST.map((p) => <TeamMember key={p.name} person={p} anchor={false} />)}
                  </ul>
                </details>
              </div>

              <div className="team" id="partner-teams">
                <h3 className="ww-subh">{t('who.team.corePartnersTitle', 'Core Partners')}</h3>
                <div className="team-cols orgs">
                  {CORE_PARTNERS.map((org) => (
                    <div key={org.key} className={`team-col org ${org.key}`}>
                      <span className="cp-logo"><img src={org.logo} alt="" width="160" height="60" loading="lazy" /></span>
                      <h3>{org.name}</h3>
                      <p className="cp-desc">{org.desc}</p>
                      <ul className="team-list cols-2">
                        {org.team.map((p) => <TeamMember key={p.name} person={p} />)}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <div className="ww-strip" tabIndex={0} role="region" aria-label="Photos from NZII convenings">
              {list('who.team.photos', STRIP).map(photo).filter(Boolean).map((ph) => (
                <figure key={ph.src} className="ww-photo">
                  <img
                    src={ph.src}
                    srcSet={srcSetOf(ph, 450, 900)}
                    sizes="(max-width:820px) 74vw, 24vw"
                    width="900"
                    height="675"
                    alt={ph.alt}
                    style={ph.position ? { objectPosition: ph.position } : undefined}
                    loading="lazy"
                  />
                </figure>
              ))}
            </div>
          </section>

          <section className="ww-part" id="partners-and-collaborators" aria-label="Collaborators">
            <div className="hero ww-sub">
              <div className="hero-text">
                <h2 className="ww-h">{t('who.collaborators.title', 'Collaborators')}</h2>
                <hr className="rule" />
                <p className="lead">{t('who.collaborators.lead', 'The Net Zero India Initiative brings together researchers and institutions across energy systems, public policy, land, development, and related fields to build a rigorous, India-specific understanding of the\u00a0transition.')}</p>
              </div>
            </div>

            <section className="section" id="collaborators-sec">
              <h2 className="sr-only">Meet the collaborators</h2>
              <div id="collaborators">
                <div className="group current">
                  <CollaboratorCards people={COLLABORATORS} />
                </div>
              </div>
            </section>

            <section className="section" id="advisory">
              <h2>{t('who.advisory.title', 'Advisory Committee')}</h2>
              <p className="adv-line">{t('who.advisory.text', 'The Advisory Committee brings together experts and representatives from diverse stakeholder groups, including industry, policy, forestry, biodiversity and energy modelling, to provide multidisciplinary perspectives and strategic guidance to the initiative.')}</p>
            </section>
          </section>

          <section className="ww-part" id="funders" aria-label="Funders">
            <div className="hero ww-sub">
              <div className="hero-text">
                <h2 className="ww-h">{t('who.funders.title', 'Funders')}</h2>
                <hr className="rule" />
              </div>
            </div>

            <section className="section">
              <article className="ww-feature">
                <div className="ww-logo">
                  <img src={schmidt.src} alt={schmidt.alt} />
                  <span>{t('who.funders.mainCaption', 'Schmidt Sciences / AX programme')}</span>
                </div>
                <div className="ww-txt">
                  <h2>{t('who.funders.mainTitle', 'Research Frontier Networks by Schmidt\u00a0Sciences')}</h2>
                  <p>{t('who.funders.mainText', 'The Schmidt Sciences Climate Center is funding Research Frontier Networks (RFNs), designed to cultivate regional talent and develop context-specific tools (e.g., regional databases, energy models, dashboards) that advance earth system research and inform energy and carbon transition pathways. Each RFN serves as an interdisciplinary, cross-sector research hub where academic institutes, research scientists, industry experts, and government representatives collaborate to address global climate challenges with solutions tailored to local needs. The RFN model targets national and sub-national scale research in the Global South, beginning in India with IIT Delhi as one hub, and expanding to other countries over time.')}</p>
                  <a className="btn" href={OPEN_CALLS_SITE} target="_blank" rel="noopener">
                    {t('who.funders.mainButton', 'IIT Delhi – Schmidt Sciences Open Calls')} <span className="ar" aria-hidden="true">↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              </article>
              <ul className="sup-tiles ww-two">
                {list('who.funders.others', FUNDER_TILES).map((f) => (
                  <li key={f.name}><span className="sup-logo"><img src={picSrc(f.logo)} alt="" /></span><span className="sup-name">{f.name}</span></li>
                ))}
              </ul>
            </section>
          </section>

          <section className="g1 ww-part" id="involved">
            <h2>{t('who.involved.title', 'Get involved')}</h2>
            <div className="rule" aria-hidden="true" />
            <div className="btns">
              <Link className="btn" to="/v4/research">{t('who.involved.button1', 'Explore our research')} <span className="ar" aria-hidden="true">→</span></Link>
              <Link className="btn line" to="/v4/collaborate">{t('who.involved.button2', 'Collaborate with us')} <span className="ar" aria-hidden="true">→</span></Link>
              <Link className="btn line" to="/v4/publications">{t('who.involved.button3', 'Publications')} <span className="ar" aria-hidden="true">→</span></Link>
              <Link className="btn line" to="/v4/contact">{t('who.involved.button4', 'Contact us')} <span className="ar" aria-hidden="true">→</span></Link>
            </div>
          </section>
        </div>
    </main>
  );
};
