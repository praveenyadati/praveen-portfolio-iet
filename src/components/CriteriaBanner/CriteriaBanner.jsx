import React from 'react'
import styles from './CriteriaBanner.module.css'
import { ietCriteria } from '../../data/profile'

export default function CriteriaBanner() {
  return (
    <section className={styles.banner}>
      <div className={styles.inner}>
        <p className={styles.top}>IET Fellowship — SHLA Evidence Map</p>
        <div className={styles.grid}>
          {ietCriteria.map(c => (
            <div
              key={c.number}
              className={`${styles.card} ${c.statusType === 'focus' ? styles.focus : styles.strong}`}
            >
              <span className={styles.icon}>{c.icon}</span>
              <div>
                <span className={styles.number}>{c.number}</span>
                <h3 className={styles.title}>{c.title}</h3>
                <p className={styles.desc}>{c.desc}</p>
                <span
                  className={`${styles.status} ${c.statusType === 'focus' ? styles.statusFocus : styles.statusStrong}`}
                >
                  {c.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
