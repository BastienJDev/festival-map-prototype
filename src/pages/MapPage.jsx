import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  Shield,
  Maximize2,
  Minimize2,
  AlertTriangle,
  TrendingUp,
  Radio
} from 'lucide-react';
import InteractiveMap from '../components/InteractiveMap';
import styles from './MapPage.module.css';

export default function MapPage() {
  const [showUsers, setShowUsers] = useState(true);
  const [showStaff, setShowStaff] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const stats = [
    { value: '6,234', label: 'Connectés', icon: Users, color: '#4FACFE' },
    { value: '3', label: 'Alertes', icon: AlertTriangle, color: '#FF3B5C' },
    { value: '+12%', label: 'Affluence', icon: TrendingUp, color: '#00D9A5' },
  ];

  return (
    <div className={`${styles.page} ${isFullscreen ? styles.fullscreen : ''}`}>
      {/* Mobile Header - Only visible on mobile */}
      <div className={styles.mobileHeader}>
        <div className={styles.headerTop}>
          <div className={styles.headerTitle}>
            <Radio size={18} className={styles.liveIcon} />
            <h1>Carte Live</h1>
          </div>
          <div className={styles.headerActions}>
            <button
              className={`${styles.toggleBtn} ${showUsers ? styles.active : ''}`}
              onClick={() => setShowUsers(!showUsers)}
            >
              <Users size={18} />
            </button>
            <button
              className={`${styles.toggleBtn} ${showStaff ? styles.active : ''}`}
              onClick={() => setShowStaff(!showStaff)}
            >
              <Shield size={18} />
            </button>
            <button
              className={styles.fullscreenBtn}
              onClick={() => setIsFullscreen(!isFullscreen)}
            >
              {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
            </button>
          </div>
        </div>

        {/* Quick Stats Row */}
        <div className={styles.statsRow}>
          {stats.map((stat, i) => (
            <div key={i} className={styles.statItem}>
              <stat.icon size={14} style={{ color: stat.color }} />
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Map Container */}
      <motion.div
        className={styles.mapWrapper}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <InteractiveMap
          showUsers={showUsers}
          showStaff={showStaff}
          fullscreen={isFullscreen}
        />
      </motion.div>

      {/* Desktop Controls - Only visible on larger screens */}
      <div className={styles.desktopControls}>
        <div className={styles.controlsLeft}>
          <h2>
            <Radio size={18} className={styles.liveIcon} />
            Carte Interactive
          </h2>
          <span className={styles.liveIndicator}>
            <span className={styles.liveDot} />
            Temps réel
          </span>
        </div>

        <div className={styles.toggles}>
          <button
            className={`${styles.desktopToggle} ${showUsers ? styles.active : ''}`}
            onClick={() => setShowUsers(!showUsers)}
          >
            <Users size={16} />
            Amis
          </button>
          <button
            className={`${styles.desktopToggle} ${showStaff ? styles.active : ''}`}
            onClick={() => setShowStaff(!showStaff)}
          >
            <Shield size={16} />
            Staff
          </button>
        </div>

        <div className={styles.quickStats}>
          {stats.map((stat, i) => (
            <div key={i} className={styles.quickStat}>
              <stat.icon size={16} style={{ color: stat.color }} />
              <span className={styles.quickStatValue}>{stat.value}</span>
              <span className={styles.quickStatLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
