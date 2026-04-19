import type { PageId } from '@/types'
import { CONTACT_CARDS, BUSINESS_INFO } from '@/data/content'
import { Footer } from '@/components/layout/Footer'
import styles from './ContactPage.module.css'

interface ContactPageProps {
  onNavigate: (page: PageId) => void
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  return (
    <div>
      {/* ── Header ── */}
      <div className={styles.header}>
        <div className={styles.eyebrow}>CONTACT</div>
        <h1 className={styles.title}>Easiest way to reach us?</h1>
        <div className={styles.phone}>{BUSINESS_INFO.phone}</div>
        <div className={styles.actions}>
          <button className="btn-primary">📞 Call now</button>
          <button className="btn-outline">💬 WhatsApp</button>
          <button className="btn-outline">✉️ Email</button>
        </div>
        <div className={styles.note}>
          We pick up M–F 8a–1p · Saturdays 9a–1p
        </div>
      </div>

      {/* ── Info cards ── */}
      <div className={styles.cards}>
        {CONTACT_CARDS.map((card) => (
          <div key={card.title} className={styles.card}>
            <div className={styles.cardIcon}>{card.icon}</div>
            <div className={styles.cardTitle}>{card.title}</div>
            <div className={styles.cardBody}>
              {card.lines.map((line, i) => (
                <span key={i}>
                  {line}
                  {i < card.lines.length - 1 && <br />}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* ── Map placeholder ── */}
      <div className={styles.map}>
        <div className={styles.mapPin} />
        <div className={styles.mapPopup}>
          FluffBrush{' '}
          <span className={styles.mapOpen}>● Open now</span>
        </div>
        <div className={styles.mapDirections}>Get directions →</div>
      </div>

      {/* ── Online booking CTA ── */}
      <div className={styles.ctaCard}>
        <div>
          <div className={styles.ctaSub}>PREFER TO BOOK ONLINE?</div>
          <div className={styles.ctaTitle}>Skip the call. Pick a time.</div>
          <div className={styles.ctaDesc}>
            Real availability, updated live. Takes about 60 seconds.
          </div>
          <button
            className="btn-primary"
            style={{ marginTop: '16px' }}
            onClick={() => onNavigate('booking')}
          >
            Find a slot →
          </button>
        </div>
        <div className={styles.ctaImg} />
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}
