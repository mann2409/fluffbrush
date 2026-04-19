import type { PageId } from '@/types'
import { SERVICES } from '@/data/services'
import { DOG_SIZES, COAT_CONDITIONS } from '@/data/pricing'
import { usePricing } from '@/hooks/usePricing'
import { Footer } from '@/components/layout/Footer'
import styles from './PricingPage.module.css'

interface PricingPageProps {
  onNavigate: (page: PageId) => void
}

export function PricingPage({ onNavigate }: PricingPageProps) {
  const { selection, estimate, setDogSize, toggleService, setCoatCondition } = usePricing()

  return (
    <div>
      <div className={styles.header}>
        <div className={styles.eyebrow}>PRICING</div>
        <h1 className={styles.title}>
          Estimate your <em>visit.</em>
        </h1>
        <p className={styles.sub}>
          Pick what you need — we'll calculate a real-time estimate. No
          surprises at the door.
        </p>
      </div>

      <div className={styles.layout}>
        {/* ── Left: configurator ── */}
        <div className={styles.card}>
          {/* Step 1: size */}
          <div className={styles.section}>
            <div className={styles.sectionNum}>1</div>
            <div className={styles.sectionTitle}>Your dog's size</div>
            <div className={styles.sizeOptions}>
              {DOG_SIZES.map((size) => (
                <button
                  key={size.id}
                  className={`${styles.sizeOption} ${selection.dogSize === size.id ? styles.sizeSelected : ''}`}
                  onClick={() => setDogSize(size.id)}
                >
                  <div className={styles.sizeEmoji}>{size.emoji}</div>
                  <div className={styles.sizeName}>{size.label}</div>
                  <div className={styles.sizeSub}>{size.weightRange}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: services */}
          <div className={styles.section}>
            <div className={styles.sectionNum}>2</div>
            <div className={styles.sectionTitle}>Pick your services</div>
            <div className={styles.serviceOptions}>
              {SERVICES.map((service) => {
                const selected = selection.selectedServiceIds.has(service.id)
                return (
                  <button
                    key={service.id}
                    className={`${styles.serviceOption} ${selected ? styles.serviceSelected : ''}`}
                    onClick={() => toggleService(service.id)}
                  >
                    <div className={styles.svcLeft}>
                      <div className={`${styles.serviceCheck} ${selected ? styles.checkSelected : ''}`} />
                      <div>
                        <div className={styles.svcName}>{service.name}</div>
                        <div className={styles.svcSub}>{service.description}</div>
                      </div>
                    </div>
                    <div className={styles.svcPrice}>${service.basePrice}</div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Step 3: coat */}
          <div className={styles.section}>
            <div className={styles.sectionNum}>3</div>
            <div className={styles.sectionTitle}>Coat condition</div>
            <div className={styles.coatOptions}>
              {COAT_CONDITIONS.map((coat) => (
                <button
                  key={coat.id}
                  className={`${styles.coatOption} ${selection.coatCondition === coat.id ? styles.coatSelected : ''}`}
                  onClick={() => setCoatCondition(coat.id)}
                >
                  <div className={styles.coatName}>{coat.label}</div>
                  <div className={styles.coatMod}>{coat.note}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Right: estimate ── */}
        <div className={styles.estimateCard}>
          <div className={styles.estimateLabel}>ESTIMATE</div>

          {estimate.lines.length === 0 ? (
            <p className={styles.estimateEmpty}>Select services above</p>
          ) : (
            estimate.lines.map((line) => (
              <div key={line.label} className={styles.estimateLine}>
                <span>{line.label}</span>
                <span>${line.amount}</span>
              </div>
            ))
          )}

          {estimate.surchargeLabel && (
            <div className={`${styles.estimateLine} ${styles.estimateSurcharge}`}>
              <span>Coat modifier ({estimate.surchargeLabel})</span>
              <span>+{estimate.surchargePct}%</span>
            </div>
          )}

          <hr className={styles.estimateDivider} />

          <div className={styles.estimateTotal}>
            <span className={styles.estimateTotalLabel}>Total estimate</span>
            <span className={styles.estimateTotalPrice}>${estimate.total}</span>
          </div>

          <button
            className={styles.bookBtn}
            onClick={() => onNavigate('booking')}
          >
            Book this combo →
          </button>

          <div className={styles.loyaltyReminder}>
            <span className={styles.loyaltyStar}>⭐</span>
            <div>
              <div className={styles.loyaltyTitle}>
                Loyalty: every 5th groom, 20% off
              </div>
              <div className={styles.loyaltySub}>
                Auto-tracked · no signup needed.
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}
