import type { PageId } from '@/types'
import styles from './CtaBand.module.css'

interface CtaBandProps {
  onNavigate: (page: PageId) => void
}

export function CtaBand({ onNavigate }: CtaBandProps) {
  return (
    <div className={styles.band}>
      <div className={styles.eyebrow}>ready when you are —</div>
      <h2 className={styles.heading}>
        Book your dog's next spa
        <br />
        day in under 60 seconds.
      </h2>
      <div className={styles.buttons}>
        <button
          className={`btn-primary ${styles.coral}`}
          onClick={() => onNavigate('booking')}
        >
          Find a slot
        </button>
        <button className="btn-glass" onClick={() => onNavigate('contact')}>
          Call us
        </button>
      </div>
    </div>
  )
}
