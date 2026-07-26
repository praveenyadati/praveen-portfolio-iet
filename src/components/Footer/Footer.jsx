import React from 'react'
import styles from './Footer.module.css'
import { profile } from '../../data/profile'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <p className={styles.name}>{profile.name}</p>
          <p className={styles.meta}>IET Fellowship Portfolio · Membership 6600007326</p>
          <p className={styles.meta}>{profile.title} · {profile.companies.join(' · ')}</p>
        </div>

        <div className={styles.right}>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className={styles.footLink}>LinkedIn</a>
          <a href={profile.links.researchgate} target="_blank" rel="noreferrer" className={styles.footLink}>ResearchGate</a>
          <a href={profile.links.scholar} target="_blank" rel="noreferrer" className={styles.footLink}>Google Scholar</a>
          <a href={profile.links.book} target="_blank" rel="noreferrer" className={styles.footLink}>Published Book</a>
        </div>
      </div>

      <div className={styles.bar}>
        <p className={styles.copy}>
          © {new Date().getFullYear()} Naga Satya Praveen Kumar Yadati · IET Fellowship Portfolio · All evidence independently verifiable
        </p>
      </div>
    </footer>
  )
}
