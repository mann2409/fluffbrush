import type { Service } from '@/types'
import { formatDuration, formatPrice } from '@/data/services'
import styles from './ServiceCard.module.css'

interface ServiceCardProps {
  service: Service
  onBook?: (service: Service) => void
}

export function ServiceCard({ service, onBook }: ServiceCardProps) {
  return (
    <div className={styles.card}>
      <div className={`${styles.image} ${service.colorClass}`}>
        <span className={styles.tag}>{service.tagline}</span>
      </div>
      <div className={styles.body}>
        <div className={styles.titleRow}>
          <span className={styles.icon}>{service.icon}</span>
          <span className={styles.name}>{service.name}</span>
        </div>
        <div className={styles.desc}>{service.description}</div>
        <div className={styles.footer}>
          <span className={styles.duration}>
            {formatDuration(service.durationMinutes)}
          </span>
          <span className={styles.price}>{formatPrice(service)}</span>
        </div>
        {onBook && (
          <button
            className={`btn-primary ${styles.bookBtn}`}
            onClick={() => onBook(service)}
          >
            Book →
          </button>
        )}
      </div>
    </div>
  )
}
