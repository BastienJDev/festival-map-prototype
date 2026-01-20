import { motion } from 'framer-motion';
import { AlertTriangle, AlertCircle, Info, Clock, User, MapPin } from 'lucide-react';
import { alerts } from '../data/festivalData';
import styles from './AlertsList.module.css';

const alertIcons = {
  critical: AlertTriangle,
  warning: AlertCircle,
  info: Info,
};

const alertColors = {
  critical: '#ff4757',
  warning: '#ffc107',
  info: '#4facfe',
};

export default function AlertsList({ limit }) {
  const displayAlerts = limit ? alerts.slice(0, limit) : alerts;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3>Alertes actives</h3>
        <span className={styles.count}>{alerts.filter(a => a.status !== 'resolved').length}</span>
      </div>

      <div className={styles.list}>
        {displayAlerts.map((alert, index) => {
          const Icon = alertIcons[alert.type];
          const color = alertColors[alert.type];

          return (
            <motion.div
              key={alert.id}
              className={`${styles.alertItem} ${styles[alert.status]}`}
              style={{ '--alert-color': color }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className={styles.iconWrapper}>
                <Icon size={18} />
                {alert.status === 'in_progress' && (
                  <span className={styles.pulseDot} />
                )}
              </div>

              <div className={styles.content}>
                <div className={styles.titleRow}>
                  <span className={styles.title}>{alert.title}</span>
                  <span className={styles.time}>
                    <Clock size={12} />
                    {alert.time}
                  </span>
                </div>

                <div className={styles.details}>
                  <span className={styles.zone}>
                    <MapPin size={12} />
                    {alert.zone}
                  </span>
                  <span className={styles.assignee}>
                    <User size={12} />
                    {alert.assignee}
                  </span>
                </div>

                <div className={styles.statusBadge}>
                  {alert.status === 'in_progress' && 'En cours'}
                  {alert.status === 'assigned' && 'Assigné'}
                  {alert.status === 'resolved' && 'Résolu'}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {limit && alerts.length > limit && (
        <button className={styles.viewAll}>
          Voir toutes les alertes ({alerts.length})
        </button>
      )}
    </div>
  );
}
