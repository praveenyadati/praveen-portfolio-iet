import React, { useState } from 'react'
import styles from './Publications.module.css'
import { publications, patents, industryAdoption } from '../../data/publications'
import { profile } from '../../data/profile'

const citationMetrics = [
  { label: 'Total citations', value: '201', note: '100% since 2021' },
  { label: 'h-index', value: '5', note: 'Google Scholar' },
  { label: 'i10-index', value: '5', note: '5 papers ≥10 citations' },
  { label: 'Top paper', value: '44 cites', note: 'Permissions Management' },
]

export default function Publications() {
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? publications : publications.slice(0, 10)

  return (
    <section className="section section--alt" id="publications">
      <div className="container">
        <p className="sectionLabel">Peer-Reviewed Output — 32 publications · 201 citations · h-index 5</p>
        <h2 className="sectionTitle">
          Publications &amp; <span className="gradText">Research Influence</span>
        </h2>
        <p className="sectionSub">
          32 peer-reviewed works spanning 2018–2026. All 201 citations received since 2021 —
          evidencing sustained, recent influence on the wider profession. h-index 5 · i10-index 5.
        </p>
        <div className="divider" />

        {/* Citation metric banner */}
        <div className={styles.citationBanner}>
          <div className={styles.citationBannerLabel}>
            Google Scholar Verified Metrics — Direct Evidence of Influence on the Wider Profession
          </div>
          <div className={styles.citationMetrics}>
            {citationMetrics.map(m => (
              <div key={m.label} className={styles.citationMetric}>
                <span className={styles.citationVal}>{m.value}</span>
                <span className={styles.citationLabel}>{m.label}</span>
                <span className={styles.citationNote}>{m.note}</span>
              </div>
            ))}
          </div>
          <p className={styles.citationInsight}>
            <strong>IET Creativity evidence:</strong> All 201 citations are since 2021 — not legacy citations.
            Four papers each cited 33–44 times independently. Researchers only cite work that shaped their own;
            these numbers are quantified proof of influence on the wider engineering profession.
          </p>
        </div>

        {/* Patent block */}
        {patents.map(pat => (
          <div key={pat.id} className={styles.patentBlock}>
            <div className={styles.patentHeader}>
              <span className={styles.patentIcon}>🔏</span>
              <div>
                <div className={styles.patentLabel}>Indian Patent — Application {pat.number}</div>
                <h3 className={styles.patentTitle}>{pat.title}</h3>
                <div className={styles.patentMeta}>{pat.field} · Filed {pat.filed} · Published {pat.published}</div>
              </div>
            </div>
            <div className={styles.patentStatus}>
              <span className={styles.patentStatusBadge}>⚡ {pat.status}</span>
              <span className={styles.patentCriterion}>{pat.criterion}</span>
            </div>
            <p className={styles.patentNote}>{pat.statusNote}</p>
            <div className={styles.patentInventors}>Co-inventors: {pat.inventors}</div>
          </div>
        ))}

        <div className={styles.list}>
          {visible.map(pub => (
            <div
              key={pub.id}
              className={`${styles.pubRow} ${pub.isBook ? styles.bookRow : ''} ${pub.citations >= 30 ? styles.highCiteRow : ''}`}
            >
              <div className={styles.pubMeta}>
                <span className={styles.pubYear}>{pub.year}</span>
                <span className={styles.pubType}>{pub.type}</span>
                {pub.citations && (
                  <span className={styles.citeBadge}>{pub.citations} cites</span>
                )}
              </div>
              <div className={styles.pubBody}>
                {pub.url ? (
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.pubTitle}
                  >
                    {pub.title} ↗
                  </a>
                ) : (
                  <span className={styles.pubTitle}>{pub.title}</span>
                )}
                <p className={styles.pubVenue}>{pub.venue}</p>
                <p className={styles.pubRelevance}>{pub.relevance}</p>
              </div>
            </div>
          ))}
        </div>

        {!showAll && publications.length > 10 && (
          <div className={styles.showMore}>
            <button
              className="btn btnGhost"
              onClick={() => setShowAll(true)}
            >
              Show all {publications.length} highlighted publications
            </button>
          </div>
        )}

        {/* Industry adoption section */}
        <div className={styles.adoptionSection}>
          <div className={styles.adoptionLabel}>IET Creativity — Direct Evidence of Influence on the Wider Profession</div>
          <h3 className={styles.adoptionTitle}>Research Adopted by Engineers at Google · Reddit · Bank of America · Blackline · Murata Vios · Clover</h3>
          <p className={styles.adoptionSub}>
            8 papers have received written appreciation from named, verified engineers at leading companies —
            each citing specific, measurable outcomes from implementing the research. This directly rebuts the IET panel's
            finding of "limited information on the significance of these publications, their influence on the wider profession."
          </p>
          <div className={styles.adoptionGrid}>
            {industryAdoption.map(item => (
              <div key={item.company + item.paper} className={styles.adoptionCard}>
                <div className={styles.adoptionCardTop}>
                  <div>
                    <div className={styles.adoptionCompany}>{item.company}</div>
                    <div className={styles.adoptionRole}>{item.role} · {item.name}</div>
                  </div>
                </div>
                <a
                  href={item.paperUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.adoptionPaperLink}
                >
                  📄 {item.paper} ↗
                </a>
                <blockquote className={styles.adoptionQuote}>"{item.quote}"</blockquote>
                <div className={styles.adoptionOutcome}>📊 {item.outcome}</div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.linksRow}>
          <a
            href={profile.links.researchgate}
            target="_blank"
            rel="noreferrer"
            className="btn btnPrimary"
          >
            All 32 Publications on ResearchGate
          </a>
          <a
            href={profile.links.scholar}
            target="_blank"
            rel="noreferrer"
            className="btn btnGhost"
          >
            Google Scholar — 201 Citations
          </a>
        </div>
      </div>
    </section>
  )
}
