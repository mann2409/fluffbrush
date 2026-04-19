import type { PageId } from '@/types'
import { SERVICES } from '@/data/services'
import { REVIEWS } from '@/data/content'
import { ServiceCard } from '@/components/ui/ServiceCard'
import { BeforeAfterSlider } from '@/components/ui/BeforeAfterSlider'
import { StarRating } from '@/components/ui/StarRating'
import { CtaBand } from '@/components/ui/CtaBand'
import { Footer } from '@/components/layout/Footer'
import styles from './HomePage.module.css'

interface HomePageProps {
  onNavigate: (page: PageId) => void
}

export function HomePage({ onNavigate }: HomePageProps) {
  const review = REVIEWS[0]

  return (
    <div>
      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroLeft}>
          <div className={styles.badge}>
            Portland's favorite dog spa · since 2019
          </div>
          <h1 className={styles.heroTitle}>
            Because your dog deserves to look{' '}
            <em>&amp; feel amazing.</em>
          </h1>
          <p className={styles.heroSub}>
            Professional grooming with love, patience, and a whole lot of
            treats. Gentle on anxious pups, great with wiggly ones.
          </p>
          <div className={styles.heroButtons}>
            <button
              className="btn-primary"
              onClick={() => onNavigate('booking')}
            >
              Book appointment →
            </button>
            <button
              className="btn-outline"
              onClick={() => onNavigate('services')}
            >
              View services
            </button>
          </div>
          <div className={styles.stats}>
            {[
              { num: '640+', label: 'happy pups' },
              { num: '4.9★', label: 'Google reviews' },
              { num: '7yrs', label: 'in the biz' },
            ].map(({ num, label }) => (
              <div key={label}>
                <div className={styles.statNum}>{num}</div>
                <div className={styles.statLabel}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.heroRight}>
          <BeforeAfterSlider dogName="LUNA" />
        </div>
      </section>

      {/* ── Features strip ── */}
      <section className={styles.featuresStrip}>
        {[
          { icon: '❤️', title: 'Certified groomers' },
          { icon: '✅', title: 'Safe & hygienic' },
          { icon: '🐾', title: 'All breeds welcome' },
          { icon: '⭐', title: 'Anxiety-friendly' },
        ].map(({ icon, title }) => (
          <div key={title} className={styles.featureItem}>
            <div className={styles.featureIcon}>{icon}</div>
            <div className={styles.featureTitle}>{title}</div>
          </div>
        ))}
      </section>

      {/* ── Services preview ── */}
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionHeading}>
          Six services, one very happy dog.
        </h2>
        <button className="btn-ghost" onClick={() => onNavigate('services')}>
          All services →
        </button>
      </div>
      <div className={styles.servicesGrid}>
        {SERVICES.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onBook={() => onNavigate('booking')}
          />
        ))}
      </div>

      {/* ── Review + Loyalty ── */}
      <div className={styles.reviewLoyalty}>
        <div className={styles.reviewCard}>
          <div className={styles.reviewQuote}>"</div>
          <p className={styles.reviewText}>{review.quote}</p>
          <div className={styles.reviewer}>
            <div className={styles.reviewerInfo}>
              <div className={styles.reviewerAvatar} />
              <div>
                <div className={styles.reviewerName}>{review.reviewerName}</div>
                <div className={styles.reviewerPet}>{review.petDescription}</div>
              </div>
            </div>
            <StarRating rating={review.rating} />
          </div>
        </div>

        <div className={styles.loyaltyCard}>
          <div className={styles.loyaltyLabel}>LOYALTY</div>
          <div className={styles.loyaltyHeadline}>
            Every 5th groom, 20% off.
          </div>
          <p className={styles.loyaltyDesc}>
            Free to join. We'll track your visits, you collect the perks.
          </p>
          <button className="btn-dark">Join the pack →</button>
        </div>
      </div>

      <CtaBand onNavigate={onNavigate} />
      <Footer onNavigate={onNavigate} />
    </div>
  )
}
