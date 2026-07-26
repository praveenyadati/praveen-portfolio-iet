import React from 'react'
import styles from './Awards.module.css'
import { awards } from '../../data/awards'

export default function Awards() {
  return (
    <section className="section" id="awards">
      <div className="container">
        <p className="sectionLabel">External Recognition — 10+ International Awards</p>
        <h2 className="sectionTitle">
          Awards &amp; <span className="gradText">Recognition</span>
        </h2>
        <p className="sectionSub">
          Independent third-party recognition of Innovation, Creativity, and Leadership
          from international engineering bodies, research societies, and industry judging panels.
        </p>
        <div className="divider" />

        <div className={styles.grid}>
          {awards.map(aw => (
            <div
              key={aw.id}
              className={`${styles.card} ${aw.isNew ? styles.newCard : ''}`}
            >
              {aw.isNew && <span className={styles.newBadge}>New 2024–2026</span>}
              <div className={styles.iconWrap}>
                <span className={styles.icon}>{aw.icon}</span>
              </div>
              <h3 className={styles.name}>{aw.name}</h3>
              <p className={styles.year}>{aw.year}</p>
              <p className={styles.note}>{aw.note}</p>
              <span className="ietCriterion">{aw.criterion}</span>
              {aw.url && (
                <a
                  href={aw.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`btn btnGhost ${styles.link}`}
                >
                  Verify ↗
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
