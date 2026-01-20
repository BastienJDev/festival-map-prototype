import { useState, useEffect } from 'react';
import { Bell, Search, Sun, Moon, Radio, Menu } from 'lucide-react';
import { festivalInfo, liveStats } from '../data/festivalData';
import styles from './Header.module.css';

export default function Header({ onMenuClick, sidebarOpen }) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isNightMode, setIsNightMode] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        {/* Mobile menu button */}
        <button className={styles.menuBtn} onClick={onMenuClick}>
          <Menu size={22} />
        </button>

        <div className={styles.eventInfo}>
          <div className={styles.liveIndicator}>
            <Radio size={14} className={styles.pulseIcon} />
            <span>LIVE</span>
          </div>
          <div className={styles.eventDetails}>
            <h1 className={styles.eventName}>{festivalInfo.name}</h1>
            <p className={styles.eventMeta}>
              {festivalInfo.dates} • {festivalInfo.location}
            </p>
          </div>
        </div>
      </div>

      <div className={styles.center}>
        <div className={styles.searchBar}>
          <Search size={18} />
          <input type="text" placeholder="Rechercher une zone, un staff..." />
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.stats}>
          <div className={styles.statItem}>
            <span className={styles.statValue}>{liveStats.connectedUsers.toLocaleString()}</span>
            <span className={styles.statLabel}>Connectés</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <span className={styles.statValue}>{liveStats.alerts}</span>
            <span className={styles.statLabel}>Alertes</span>
          </div>
        </div>

        <div className={styles.actions}>
          <button
            className={styles.iconBtn}
            onClick={() => setIsNightMode(!isNightMode)}
            title={isNightMode ? "Mode jour" : "Mode nuit"}
          >
            {isNightMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button className={styles.iconBtn} title="Notifications">
            <Bell size={20} />
            <span className={styles.badge}>3</span>
          </button>
        </div>

        <div className={styles.time}>
          {currentTime.toLocaleTimeString('fr-FR', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </div>
      </div>
    </header>
  );
}
