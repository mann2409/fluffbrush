import type { PageId } from '@/types'
import { GALLERY_DOGS } from '@/data/content'
import { BeforeAfterSlider } from '@/components/ui/BeforeAfterSlider'
import { Footer } from '@/components/layout/Footer'
import styles from './GalleryPage.module.css'

interface GalleryPageProps {
  onNavigate: (page: PageId) => void
}

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  return (
    <div>
      <div className={styles.header}>
        <h1 className={styles.title}>Transformations 🐾</h1>
        <p className={styles.sub}>Before &amp; afters from our happiest pups</p>
      </div>

      <div className={styles.grid}>
        {GALLERY_DOGS.map((dog) => (
          <div key={dog.id} className={styles.item}>
            <BeforeAfterSlider
              beforeGradient={dog.beforeGradient}
              afterGradient={dog.afterGradient}
              dogName={dog.name.toUpperCase()}
              compact
            />
            <div className={styles.info}>
              <span className={styles.serviceTag}>{dog.service}</span>
              <div className={styles.dogName}>{dog.name}</div>
              <div className={styles.breed}>{dog.breed}</div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.loadMore}>
        <button className="btn-ghost">Load more transformations</button>
      </div>

      <div className={styles.cta}>
        <h2 className={styles.ctaTitle}>Your dog could be next.</h2>
        <p className={styles.ctaSub}>We post fresh transformations every week.</p>
        <button className="btn-dark" onClick={() => onNavigate('booking')}>
          Book a groom →
        </button>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}
