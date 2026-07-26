import React from 'react'
import styles from './Creativity.module.css'
import { keyInfluences, creativityTimeline, researchStats } from '../../data/publications'
import { profile } from '../../data/profile'

export default function Creativity() {
  return (
    <section className="section section--alt" id="creativity">
      <div className="container">
        <p className="sectionLabel">IET Criterion 2 — Primary Evidence</p>
        <h2 className="sectionTitle">
          Creativity &amp; <span className="gradText">Influence on the Profession</span>
        </h2>
        <p className="sectionSub">
          Novel ideas with documented influence on the wider profession — published book,
          keynote speeches, Best Paper Award, Top 24 external validation, and 8+ years
          of sustained creative research output.
        </p>
        <div className="divider" />

        {/* Research Stats */}
        <div className={styles.statsGrid}>
          {researchStats.map(s => (
            <div key={s.label} className={styles.stat}>
              <span className={`${styles.statVal} ${styles[`statVal_${s.color}`]}`}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Key Influence Cards */}
        <h3 className={styles.subhead}>Key Creative Contributions with Wider Impact</h3>
        <div className={styles.influenceGrid}>
          {keyInfluences.map(inf => (
            <div
              key={inf.title}
              className={`${styles.influenceCard} ${inf.isBook ? styles.bookCard : ''} ${inf.isTop24 ? styles.top24Card : ''}`}
            >
              <div className={styles.infHead}>
                <span className={styles.infYear}>{inf.year}</span>
                <div className={styles.infTags}>
                  {inf.tags.map(t => (
                    <span key={t} className={styles.infTag}>{t}</span>
                  ))}
                </div>
              </div>
              <h4 className={styles.infTitle}>{inf.title}</h4>
              <p className={styles.infImpact}>{inf.impact}</p>
              {inf.url && (
                <a
                  href={inf.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`btn btnGhost ${styles.infLink}`}
                >
                  View Evidence ↗
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Creativity Timeline */}
        <h3 className={styles.subhead}>8-Year Research Output — IET SHLA Sustained Creativity</h3>
        <div className={styles.timeline}>
          {creativityTimeline.map(t => (
            <div key={t.year} className={styles.timelineRow}>
              <span className={styles.timelineYear}>{t.year}</span>
              <div className={styles.timelineBar}>
                <div
                  className={styles.timelineFill}
                  style={{ width: `${Math.min(parseInt(t.count) / 9 * 100, 100)}%` }}
                />
              </div>
              <span className={styles.timelinePubs}>{t.pubs}</span>
              <span className={styles.timelineCount}>{t.count}</span>
            </div>
          ))}
        </div>

        {/* Book Feature */}
        <div className={styles.bookFeature}>
          <div className={styles.bookBadge}>📖 Published Book</div>
          <h3 className={styles.bookTitle}>CI/CD Pipeline Security and Continuous Testing</h3>
          <p className={styles.bookDesc}>
            Full-length practitioner book published on Google Play — extending original 2021 research
            into a global resource shaping how engineering teams approach pipeline security.
            Demonstrates creative output that goes beyond academic contribution to directly influence
            professional practice worldwide.
          </p>
          <div className={styles.bookCtas}>
            <a
              href={profile.links.book}
              target="_blank"
              rel="noreferrer"
              className="btn btnPrimary"
            >
              View on Google Play
            </a>
            <a
              href={profile.links.icctm}
              target="_blank"
              rel="noreferrer"
              className="btn btnGhost"
            >
              ICCTM Keynote Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
