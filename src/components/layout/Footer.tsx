import type { PageId } from '@/types'
import styles from './Footer.module.css'

interface FooterProps {
  onNavigate: (page: PageId) => void
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.brand}>
          <div className={styles.brandLogo}>
            <div className={styles.brandIcon}>🐾</div>
            FluffBrush
          </div>
          <p className={styles.tagline}>
            A small-shop dog grooming studio. Gentle hands, good treats, and
            the best blowout in town.
          </p>
          <div className={styles.rating}>★ 4.9 · 640 reviews</div>
        </div>

        <div className={styles.col}>
          <div className={styles.colTitle}>EXPLORE</div>
          <ul>
            {(['services', 'pricing', 'gallery', 'about'] as PageId[]).map(
              (p) => (
                <li key={p}>
                  <button onClick={() => onNavigate(p)}>
                    {p.charAt(0).toUpperCase() + p.slice(1)}
                  </button>
                </li>
              )
            )}
          </ul>
        </div>

        <div className={styles.col}>
          <div className={styles.colTitle}>BOOK</div>
          <ul>
            <li><button onClick={() => onNavigate('booking')}>New appointment</button></li>
            <li><button>Loyalty program</button></li>
            <li><button>Gift cards</button></li>
            <li><button>Policies</button></li>
          </ul>
        </div>

        <div className={styles.col}>
          <div className={styles.colTitle}>VISIT</div>
          <ul>
            <li>123 Barker St</li>
            <li>Portland, OR 97214</li>
            <li>M–F 8a–6p · Sat 9a–5p</li>
            <li className={styles.closed}>Sun closed</li>
          </ul>
        </div>

        <div className={styles.col}>
          <div className={styles.colTitle}>FOLLOW</div>
          <ul>
            <li><button>Instagram</button></li>
            <li><button>TikTok</button></li>
            <li><button>Facebook</button></li>
            <li><button>Newsletter</button></li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>© 2026 FluffBrush Grooming Co.</span>
        <span>Made with ❤️ for good dogs.</span>
      </div>
    </footer>
  )
}
