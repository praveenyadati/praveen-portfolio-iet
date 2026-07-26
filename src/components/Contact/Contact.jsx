import React from 'react'
import styles from './Contact.module.css'
import { contactLinks } from '../../data/profile'

export default function Contact() {
  return (
    <section className="section section--alt" id="contact">
      <div className="container">
        <p className="sectionLabel">Connect &amp; Verify</p>
        <h2 className="sectionTitle">
          Profiles &amp; <span className="gradText">Verification Links</span>
        </h2>
        <p className="sectionSub">
          All achievements are independently verifiable. Every link below provides
          direct access to third-party confirmation of the evidence presented.
        </p>
        <div className="divider" />

        <div className={styles.grid}>
          {contactLinks.map(cl => (
            <a
              key={cl.label}
              href={cl.url}
              target="_blank"
              rel="noreferrer"
              className={styles.card}
              style={{ background: cl.bg }}
            >
              <span className={styles.icon}>{cl.icon}</span>
              <div className={styles.body}>
                <span className={styles.label}>{cl.label}</span>
                <span className={styles.sub}>{cl.sub}</span>
              </div>
              <span className={styles.arrow}>↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
