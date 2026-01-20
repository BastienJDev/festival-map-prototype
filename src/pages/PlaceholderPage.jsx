import { motion } from 'framer-motion';
import { Construction } from 'lucide-react';
import styles from './PlaceholderPage.module.css';

export default function PlaceholderPage({ title }) {
  return (
    <motion.div
      className={styles.page}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className={styles.content}>
        <div className={styles.icon}>
          <Construction size={48} />
        </div>
        <h1>{title}</h1>
        <p>Cette page est en cours de développement.</p>
        <span className={styles.hint}>Revenez bientôt pour découvrir cette fonctionnalité !</span>
      </div>
    </motion.div>
  );
}
