import React from 'react'
import styles from './Innovation.module.css'
import { innovations, sustainedYears } from '../../data/innovations'
import { mediaPress } from '../../data/profile'

const accentMap = {
  default: { border: 'var(--accent)', glow: 'rgba(99,102,241,0.2)' },
  gold:    { border: 'var(--gold)',   glow: 'rgba(245,158,11,0.2)' },
  green:   { border: 'var(--green)',  glow: 'rgba(16,185,129,0.2)' },
}

const outcomeBg = {
  green: 'rgba(16,185,129,0.12)',
  blue:  'rgba(14,165,233,0.12)',
  gold:  'rgba(245,158,11,0.12)',
}

const outcomeColor = {
  green: 'var(--green)',
  blue:  'var(--accent2)',
  gold:  'var(--gold)',
}

export default function Innovation() {
  return (
    <section className="section" id="innovation">
      <div className="container">
        <p className="sectionLabel">IET Criterion 1 — Primary Evidence</p>
        <h2 className="sectionTitle">
          Innovation &amp; <span className="gradText">Measurable Impact</span>
        </h2>
        <p className="sectionSub">
          Specific innovations — each with a defined problem, novel solution, and verifiable
          measurable outcomes. Google Summer of Code winner (2012) through WhatsApp 3 billion
          users (2026): 14 years of recognised technical excellence, far exceeding IET's 5-year SHLA requirement.
        </p>
        <div className="divider" />

        {/* Sustained years bar */}
        <div className={styles.yearBar}>
          <span className={styles.yearBarLabel}>14 Years of Recognised Achievement (2012–2026) →</span>
          <div className={styles.years}>
            {sustainedYears.map(y => (
              <div
                key={y.year}
                className={`${styles.yearChip} ${y.active ? styles.yearActive : ''}`}
              >
                {y.year}
              </div>
            ))}
          </div>
          <span className={styles.yearBarNote}>● Active production-grade innovation</span>
        </div>

        {/* DoorDash manager quote callout */}
        <div className={styles.managerQuote}>
          <div className={styles.mqLabel}>IET Innovation Evidence — Direct Manager Verification</div>
          <blockquote className={styles.mqText}>
            "Praveen stands among the <strong>top 1% of engineers</strong> I've encountered… his role was not only critical to our team's success, but <strong>indispensable to major business outcomes</strong> at DoorDash. He was the <strong>sole Android engineer</strong> within one of the company's most strategically important verticals."
          </blockquote>
          <p className={styles.mqAttrib}>— Niting Qi, Engineering Manager, Dasher Growth Team · DoorDash · Sep 2025 Reference Letter</p>
        </div>

        {/* Innovation cards */}
        <div className={styles.cards}>
          {innovations.map(inn => {
            const ac = accentMap[inn.accent] || accentMap.default
            return (
              <div
                key={inn.id}
                className={styles.card}
                style={{ borderTopColor: ac.border }}
              >
                <div className={styles.cardHead}>
                  <span className={styles.year}>{inn.year}</span>
                  <div className={styles.sectorTags}>
                    {inn.sectors.map(s => (
                      <span key={s} className={styles.sector}>{s}</span>
                    ))}
                  </div>
                </div>

                <h3 className={styles.cardTitle}>{inn.title}</h3>

                <div className={styles.block}>
                  <span className={styles.blockLabel}>Problem</span>
                  <p className={styles.blockText}>{inn.problem}</p>
                </div>

                <div className={styles.block}>
                  <span className={styles.blockLabel} style={{ color: ac.border }}>
                    Novel Approach
                  </span>
                  <p className={styles.blockText}>{inn.solution}</p>
                </div>

                <div className={styles.outcomes}>
                  {inn.outcomes.map(o => (
                    <div
                      key={o.label}
                      className={styles.outcome}
                      style={{ background: outcomeBg[o.color] || outcomeBg.green }}
                    >
                      <span
                        className={styles.outcomeNum}
                        style={{ color: outcomeColor[o.color] || outcomeColor.green }}
                      >
                        {o.num}
                      </span>
                      <span className={styles.outcomeLabel}>{o.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Media & press coverage */}
        <div className={styles.pressSection}>
          <div className={styles.pressSectionLabel}>IET Innovation — Scale of Acknowledgment &amp; Media Coverage</div>
          <h3 className={styles.pressSectionTitle}>National &amp; International Press Coverage</h3>
          <div className={styles.pressGrid}>
            {mediaPress.map(item => (
              <a
                key={item.outlet}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className={styles.pressCard}
              >
                <div className={styles.pressOutlet}>{item.outlet}</div>
                <div className={styles.pressType}>{item.type}</div>
                <div className={styles.pressTitle}>{item.title}</div>
                {item.note && <div className={styles.pressNote}>{item.note}</div>}
                <span className={styles.pressLink}>Read article ↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
