import styles from './WhatsAppFab.module.css'

export function WhatsAppFab() {
  return (
    <button
      className={styles.fab}
      aria-label="Contact us on WhatsApp"
      onClick={() => window.open('https://wa.me/15035550123', '_blank')}
    >
      💬
    </button>
  )
}
