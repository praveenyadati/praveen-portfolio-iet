import React from 'react'
import styles from './Leadership.module.css'
import { profile } from '../../data/profile'

const leadershipItems = [
  {
    icon: '⚡',
    type: 'IEEE — Highest Grade Engineering Honour',
    title: 'IEEE Senior Member — Peer-Elected for Significant Contributions to the Profession',
    org: 'Institute of Electrical and Electronics Engineers (IEEE) · Elevated Oct 2024',
    detail: 'Elevated to IEEE Senior Member grade — IEEE\'s own words: "an honor bestowed only to those who have made significant contributions to the profession." Only 10% of IEEE\'s 460,000 members hold Senior Member status. In 2025, also appointed to the IEEE A&A Committee Senior Member Review Panel — evaluating other engineers\' applications for Senior Member elevation.',
    highlight: 'Top 10% of IEEE globally · A&A Review Panelist 2025',
    criterion: 'IET: Leadership + Creativity — Peer-Validated Distinction',
    accent: 'gold',
    url: null,
  },
  {
    icon: '🏛️',
    type: 'SCRS — Distinguished Fellow + Advisory Board',
    title: 'SCRS Distinguished Fellow · Advisory Board Member',
    org: 'Soft Computing Research Society (SCRS) · Fellow Jul 2025 · Advisory Board (ongoing)',
    detail: 'Selected as a Distinguished Fellow of SCRS by executive board recommendation (July 2025) — recognising "significant contributions to research and development in soft computing and allied areas." Separately also a named Advisory Board member alongside faculty from IIT Delhi, IIT Kanpur, NTU Singapore, UTS Sydney, and Stellenbosch University. Also served as SCRS Fellowship Assessor — evaluating Fellow Membership applications from other candidates.',
    highlight: 'Distinguished Fellow + Advisory Board + Fellowship Assessor',
    criterion: 'IET: Leadership + Creativity — Triple SCRS Role',
    accent: 'green',
    url: 'https://www.scrs.in/page/advisory-committee',
  },
  {
    icon: '🎤',
    type: 'Invited Keynote Speaker (5 Conferences) · Session Chair',
    title: 'Keynote Speaker — ICCTM · ICCIDC · IJCACI 2026 · AIC 2025 · ICDSA 2025 · Session Chair, IJCACI 2026',
    org: 'IEEE World Conference AIC 2025 (IETE Delhi) · ICDSA 2025 MNIT Jaipur (SCOPUS/Springer) · ICCTM · ICCIDC · IJCACI 2026',
    detail: 'Invited to deliver keynote addresses at five international engineering, AI, and cybersecurity conferences — including AIC 2025 (IEEE World Conference, organised by IETE Delhi Centre) and ICDSA 2025 (Malaviya National Institute of Technology Jaipur, SCOPUS-indexed Springer proceedings). At IJCACI 2026, served a dual role: both invited keynote speaker and Session Chair — exactly the type of "prestige invitation to organising committee / conference chair" cited by IET as Creativity evidence. Five keynotes across three years (2024–2026) evidences sustained thought leadership.',
    highlight: '5 keynotes · Session Chair IJCACI 2026 · IEEE · SCOPUS',
    criterion: 'IET: Creativity + Leadership — Prestige Conference Role',
    accent: 'gold',
    url: 'https://theioes.org/conference/ijcaci2026/speaker/talk/142',
  },
  {
    icon: '🏅',
    type: 'Professional Fellowships (3)',
    title: 'FIETE · FIES · Raptors Fellowship',
    org: 'Institution of Electronics & Telecommunication Engineers (IETE) · Institution of Engineering and Sciences (IES) · Raptors',
    detail: 'Elected Fellow by three separate professional bodies — FIETE (Institution of Electronics and Telecommunication Engineers, India\'s premier electronics body), FIES (Institution of Engineering and Sciences), and Raptors Fellowship. Fellowship election by peers is among the strongest evidence of sustained leadership and professional distinction recognised by the engineering community.',
    highlight: 'Elected by peers across 3 professional bodies',
    criterion: 'IET: Leadership + Creativity — Peer Election',
    accent: 'green',
    url: null,
  },
  {
    icon: '👨‍💻',
    type: 'Staff Engineer — Commercial Scale Leadership',
    title: 'Staff Software Engineer — Meta · Core Engineer, WhatsApp Meta AI',
    org: 'Meta (Menlo Park)',
    detail: 'Staff Engineer at Meta — the senior engineering leadership track. Led the Android implementation of WhatsApp Meta AI Incognito Mode, shipped globally to 3 billion users. Staff Engineer level requires sustained influence beyond individual deliverables: technical direction-setting, cross-team architecture decisions, and engineering culture leadership.',
    highlight: '3 billion users · Staff Engineer at Meta',
    criterion: 'IET: Innovation + Leadership — Measurable Commercial Impact',
    accent: 'default',
    url: null,
  },
  {
    icon: '⚖️',
    type: 'Expert Judging & Assessment Roles',
    title: 'Judge — Science Olympiad · MedHacks · Hackathons · IEEE SM Panel · SCRS Fellow Panel',
    org: 'Ohio State Science Day 2024 · MedHacks Season 2 · IEEE A&A Committee · SCRS Fellowship Program',
    detail: 'Appointed as expert judge and assessor across multiple high-profile programmes: 2024 Ohio State Science Day, MedHacks Season 2 medical hackathon, Fun Hackathon Weekend 2024, and IEEE Senior Member Review Panel. Simultaneously appointed as Assessor for the SCRS Fellow Membership Programme — evaluating candidates\' qualifications, contributions, and impact. These roles signal that Praveen is trusted to evaluate other professionals at the highest level.',
    highlight: 'Evaluating other engineers and scientists at Senior/Fellow level',
    criterion: 'IET: Leadership — Governance of the Profession',
    accent: 'default',
    url: null,
  },
  {
    icon: '🌱',
    type: 'Community Leadership — Globally Ranked Mentor',
    title: 'ADPList Top 50 Mentor · Top 100 Mentor (×3)',
    org: 'ADPList (Global Mentoring Platform) · Sep 2025 – Jun 2026',
    detail: 'Independently ranked Top 50 Mentor globally on ADPList (Sep 2025) and Top 100 Mentor three consecutive times (Dec 2025, Mar 2026, Jun 2026). Delivered 22 mentoring sessions totalling 660 minutes — sustained, platform-verified recognition of mentoring impact on the global engineering community.',
    highlight: 'Top 50 globally · 22 sessions · 660 mentoring minutes',
    criterion: 'IET: Leadership — Sustained Profession Development',
    accent: 'green',
    url: 'https://adplist.org/mentors/praveen-kumar-zQtG',
  },
  {
    icon: '📋',
    type: 'Academic Leadership — 50+ Peer Reviews',
    title: 'Peer Reviewer — IJSR · IJCSERD · IJCSITR · IEEE Journals · Manning Publications',
    org: 'Multiple International Journals · Manning Publications (Fight Fraud with Machine Learning)',
    detail: 'Certified peer reviewer for multiple international journals with 50+ documented review completions across IJSR, IJCSERD, IJCSITR, and IEEE publications. Also reviewed the Manning Publications book "Fight Fraud with Machine Learning" — contributing to the quality and direction of practitioner-facing knowledge in the field.',
    highlight: '50+ documented reviews · book reviewer · IEEE journals',
    criterion: 'IET: Leadership + Creativity — Profession Governance',
    accent: 'default',
    url: null,
  },
]

const accentMap = {
  green:   { border: 'var(--green)',  tag: 'rgba(16,185,129,0.12)', tagText: 'var(--green)' },
  gold:    { border: 'var(--gold)',   tag: 'rgba(245,158,11,0.12)', tagText: 'var(--gold)' },
  default: { border: 'var(--accent)', tag: 'rgba(99,102,241,0.12)', tagText: 'var(--accent)' },
}

export default function Leadership() {
  return (
    <section className="section" id="leadership">
      <div className="container">
        <p className="sectionLabel">IET Criterion 3 — Strong Evidence</p>
        <h2 className="sectionTitle">
          Leadership &amp; <span className="gradText">Strategic Direction</span>
        </h2>
        <p className="sectionSub">
          IEEE Senior Member · SCRS Distinguished Fellow · 5 international keynotes · Session Chair IJCACI 2026 ·
          3 fellowships · IEEE Senior Member Review Panelist · SCRS Fellowship Assessor · Top 50 global mentor ·
          50+ peer reviews · Staff Engineer at Meta (WhatsApp — 3 billion users).
        </p>
        <div className="divider" />

        <div className={styles.grid}>
          {leadershipItems.map(item => {
            const ac = accentMap[item.accent] || accentMap.default
            return (
              <div
                key={item.title}
                className={styles.card}
                style={{ borderTopColor: ac.border }}
              >
                <div className={styles.head}>
                  <span className={styles.icon}>{item.icon}</span>
                  <div>
                    <span className={styles.type}>{item.type}</span>
                    <h3 className={styles.title}>{item.title}</h3>
                    <p className={styles.org}>{item.org}</p>
                  </div>
                </div>
                <p className={styles.detail}>{item.detail}</p>
                <div className={styles.footer}>
                  <span
                    className={styles.highlight}
                    style={{ background: ac.tag, color: ac.tagText }}
                  >
                    {item.highlight}
                  </span>
                  <span className="ietCriterion">{item.criterion}</span>
                </div>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`btn btnGhost ${styles.link}`}
                  >
                    View Profile ↗
                  </a>
                )}
              </div>
            )
          })}
        </div>

        {/* SCRS Feature */}
        <div className={styles.scrsFeature}>
          <div className={styles.scrsLabel}>Most Powerful IET Leadership Evidence</div>
          <h3 className={styles.scrsTitle}>
            SCRS Triple Role — Distinguished Fellow · Advisory Board · Fellowship Assessor
          </h3>
          <p className={styles.scrsBody}>
            Praveen holds three simultaneous roles at SCRS: <strong>Distinguished Fellow</strong> (elected Jul 2025 by executive board recommendation), <strong>Advisory Board Member</strong> (named alongside faculty from IIT Delhi, IIT Kanpur, NTU Singapore, UTS Sydney, and Stellenbosch University), and <strong>Fellowship Assessor</strong> (evaluating other engineers' applications for Fellow Membership). This triple role — elected, governing, and gate-keeping — directly and comprehensively answers the IET panel's concern that only individual contributor roles were evidenced.
          </p>
          <a
            href={profile.links.scrs}
            target="_blank"
            rel="noreferrer"
            className="btn btnPrimary"
          >
            Verify SCRS Advisory Board Listing
          </a>
        </div>
      </div>
    </section>
  )
}
