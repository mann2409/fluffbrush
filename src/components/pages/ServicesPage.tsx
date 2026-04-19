import type { PageId } from '@/types'
import { SERVICES } from '@/data/services'
import { ServiceCard } from '@/components/ui/ServiceCard'
import { CtaBand } from '@/components/ui/CtaBand'
import { Footer } from '@/components/layout/Footer'
import styles from './ServicesPage.module.css'

interface ServicesPageProps {
  onNavigate: (page: PageId) => void
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div>
      <div className={styles.header}>
        <h2 className={styles.heading}>Six services, one very happy dog.</h2>
        <button className="btn-ghost" onClick={() => onNavigate('booking')}>
          Book now →
        </button>
      </div>

      <div className={styles.grid}>
        {SERVICES.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onBook={() => onNavigate('booking')}
          />
        ))}
      </div>

      <CtaBand onNavigate={onNavigate} />
      <Footer onNavigate={onNavigate} />
    </div>
  )
}
