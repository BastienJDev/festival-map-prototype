import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Map,
  Users,
  AlertTriangle,
  BarChart3,
  MessageSquare,
  Settings,
  Music,
  LogOut,
  ChevronLeft,
  ChevronRight,
  X
} from 'lucide-react';
import styles from './Sidebar.module.css';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Map, label: 'Carte Live', path: '/map' },
  { icon: Users, label: 'Staff', path: '/staff' },
  { icon: AlertTriangle, label: 'Alertes', path: '/alerts' },
  { icon: BarChart3, label: 'Analytics', path: '/analytics' },
  { icon: MessageSquare, label: 'Messages', path: '/messages' },
  { icon: Settings, label: 'Configuration', path: '/settings' },
];

export default function Sidebar({ isOpen, mobileOpen, onToggle, onMobileClose }) {
  return (
    <>
      <aside className={`${styles.sidebar} ${isOpen ? '' : styles.collapsed} ${mobileOpen ? styles.mobileOpen : ''}`}>
        {/* Toggle button - Desktop */}
        <button className={styles.toggleBtn} onClick={onToggle} title={isOpen ? 'Réduire' : 'Agrandir'}>
          {isOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
        </button>

        {/* Close button - Mobile */}
        <button className={styles.closeBtn} onClick={onMobileClose}>
          <X size={20} />
        </button>

        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <Music size={24} />
          </div>
          {isOpen && (
            <div className={styles.logoText}>
              <span className={styles.logoTitle}>Festival</span>
              <span className={styles.logoSubtitle}>Map</span>
            </div>
          )}
        </div>

        <nav className={styles.nav}>
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `${styles.navItem} ${isActive ? styles.active : ''}`
              }
              onClick={onMobileClose}
              title={!isOpen ? item.label : undefined}
            >
              <item.icon size={20} />
              {isOpen && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className={styles.footer}>
          <div className={styles.user}>
            <div className={styles.avatar}>AD</div>
            {isOpen && (
              <div className={styles.userInfo}>
                <span className={styles.userName}>Admin</span>
                <span className={styles.userRole}>Organisateur</span>
              </div>
            )}
          </div>
          {isOpen && (
            <button className={styles.logoutBtn}>
              <LogOut size={18} />
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
