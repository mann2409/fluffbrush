import styles from './StarRating.module.css'

interface StarRatingProps {
  rating: number
  max?: number
}

export function StarRating({ rating, max = 5 }: StarRatingProps) {
  return (
    <span className={styles.stars}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={i < rating ? styles.filled : styles.empty}>
          ★
        </span>
      ))}
    </span>
  )
}
