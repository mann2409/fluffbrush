import type { PageId } from '@/types'
import { TEAM_MEMBERS, CERTIFICATIONS, TIMELINE_ENTRIES } from '@/data/content'
import { Footer } from '@/components/layout/Footer'
import styles from './AboutPage.module.css'

interface AboutPageProps {
  onNavigate: (page: PageId) => void
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* ── Hero ── */}
      <div className={styles.heroSection}>
        <h1 className={styles.heroTitle}>
          built <em>around dogs,</em> not hurry.
        </h1>
        <p className={styles.heroSub}>
          We only take three dogs a day. It means longer waits — and a much
          better day for your pup.
        </p>
      </div>

      {/* ── About images ── */}
      <div className={styles.images}>
        {[
          { colorClass: 'about-img-color-1', caption: 'FOUNDER · MAYA & LEO' },
          { colorClass: 'about-img-color-2', caption: 'SHOP INTERIOR' },
          { colorClass: 'about-img-color-3', caption: 'MORNING ROUTINE' },
        ].map(({ colorClass, caption }) => (
          <div key={caption}>
            <div className={`${styles.imgBlock} ${colorClass}`} />
            <div className={styles.imgCaption}>{caption}</div>
          </div>
        ))}
      </div>

      {/* ── Timeline ── */}
      <div className={styles.timelineSection}>
        <div className={styles.timelineEyebrow}>OUR JOURNEY</div>
        <h2 className={styles.timelineTitle}>
          Seven years, one very scruffy rescue.
        </h2>

        {TIMELINE_ENTRIES.map((entry) => (
          <div key={entry.year} className={styles.timelineItem}>
            <div
              className={`${styles.timelineYear} ${entry.variant === 'highlight' ? styles.timelineYearDark : ''}`}
            >
              {entry.year}
            </div>
            <div
              className={`${styles.timelineCard} ${entry.variant === 'highlight' ? styles.timelineCardHighlight : ''}`}
            >
              {entry.hasImage && <div className={styles.timelineImg} />}
              <div className={styles.timelineCardTitle}>{entry.title}</div>
              <div className={styles.timelineCardBody}>{entry.body}</div>
              {entry.cta && (
                <>
                  <br />
                  <button
                    className="btn-dark"
                    onClick={() => onNavigate('booking')}
                  >
                    {entry.cta}
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* ── Team ── */}
      <div className={styles.teamSection}>
        <h2 className={styles.teamTitle}>Meet the humans (and Leo).</h2>
        <div className={styles.teamGrid}>
          {TEAM_MEMBERS.map((member) => (
            <div key={member.id} className={styles.teamCard}>
              <div className={`${styles.teamImg} ${member.colorClass}`} />
              <div className={styles.teamInfo}>
                <div className={styles.teamName}>{member.name}</div>
                <div className={styles.teamRole}>{member.role}</div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.certs}>
          {CERTIFICATIONS.map((cert) => (
            <div key={cert.label} className={styles.certItem}>
              <span className={styles.certIcon}>✅</span>
              <div>
                <div>{cert.label}</div>
                <small className={styles.certDetail}>{cert.detail}</small>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}
