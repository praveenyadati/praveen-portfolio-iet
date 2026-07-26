import React from 'react'
import styles from './Hero.module.css'
import { profile, heroPills, certifications } from '../../data/profile'

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.blob1} />
        <div className={styles.blob2} />
      </div>

      <div className={styles.inner}>
        <div className={styles.photoCol}>
          <div className={styles.ring}>
            <img
              src={profile.photo}
              alt={profile.name}
              className={styles.photo}
            />
          </div>
          <div className={styles.certBadges}>
            {certifications.map(c => (
              <span key={c} className={styles.certBadge}>{c}</span>
            ))}
          </div>
        </div>

        <div className={styles.content}>
          <p className={styles.label}>IET Fellowship Portfolio · SHLA Evidence</p>
          <h1 className={styles.name}>
            Naga Satya Praveen<br />
            <span className="gradText">Kumar Yadati</span>
          </h1>
          <p className={styles.title}>{profile.title} · {profile.companies.join(' · ')}</p>
          <p className={styles.tagline}>{profile.tagline}</p>

          <div className={styles.pills}>
            {heroPills.map(p => (
              <div key={p.label} className={styles.pill}>
                <span className={styles.pillNum}>{p.num}</span>
                <span className={styles.pillLabel}>{p.label}</span>
              </div>
            ))}
          </div>

          <div className={styles.ctas}>
            <a href="#innovation" className="btn btnPrimary">
              View Innovation Evidence
            </a>
            <a
              href={profile.links.researchgate}
              target="_blank"
              rel="noreferrer"
              className="btn btnGhost"
            >
              ResearchGate Profile
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn btnGhost"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
