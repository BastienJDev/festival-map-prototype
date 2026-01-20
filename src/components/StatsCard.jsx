import { motion } from 'framer-motion';
import styles from './StatsCard.module.css';

export default function StatsCard({
  icon: Icon,
  label,
  value,
  subValue,
  trend,
  color = '#e94560',
  delay = 0
}) {
  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      style={{ '--card-color': color }}
    >
      <div className={styles.iconWrapper}>
        <Icon size={22} />
      </div>

      <div className={styles.content}>
        <span className={styles.label}>{label}</span>
        <div className={styles.valueRow}>
          <span className={styles.value}>{value}</span>
          {subValue && <span className={styles.subValue}>{subValue}</span>}
        </div>

        {trend !== undefined && (
          <div className={`${styles.trend} ${trend >= 0 ? styles.positive : styles.negative}`}>
            <span>{trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%</span>
            <span className={styles.trendLabel}>vs hier</span>
          </div>
        )}
      </div>

      <div className={styles.glow} />
    </motion.div>
  );
}
