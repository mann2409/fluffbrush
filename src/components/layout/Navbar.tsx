import type { PageId } from '@/types'
import styles from './Navbar.module.css'

interface NavbarProps {
  currentPage: PageId
  onNavigate: (page: PageId) => void
}

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'booking', label: 'Booking' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  return (
    <nav className={styles.nav}>
      <button className={styles.logo} onClick={() => onNavigate('home')}>
        <div className={styles.logoIcon}>🐾</div>
        FluffBrush
      </button>

      <ul className={styles.links}>
        {NAV_LINKS.map(({ id, label }) => (
          <li key={id}>
            <button
              className={`${styles.link} ${currentPage === id ? styles.active : ''}`}
              onClick={() => onNavigate(id)}
            >
              {label}
            </button>
          </li>
        ))}
      </ul>

      <div className={styles.right}>
        <button className={styles.phone}>📞 (503) 555-0123</button>
        <button className="btn-primary" onClick={() => onNavigate('booking')}>
          Book now
        </button>
      </div>
    </nav>
  )
}
