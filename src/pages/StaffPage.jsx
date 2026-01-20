import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Shield,
  UtensilsCrossed,
  Heart,
  Crown,
  Search,
  Plus,
  MapPin,
  Phone,
  MoreVertical,
  Filter
} from 'lucide-react';
import { staffMembers } from '../data/festivalData';
import styles from './StaffPage.module.css';

const roleConfig = {
  security: { icon: Shield, label: 'Sécurité', color: '#e94560' },
  server: { icon: UtensilsCrossed, label: 'Serveur', color: '#f5af19' },
  medical: { icon: Heart, label: 'Médical', color: '#ff4757' },
  manager: { icon: Crown, label: 'Manager', color: '#d4af37' },
};

const statusConfig = {
  active: { label: 'En service', color: '#00d9a5' },
  intervention: { label: 'En intervention', color: '#ff4757' },
  break: { label: 'En pause', color: '#ffc107' },
  offline: { label: 'Hors ligne', color: '#6c757d' },
};

export default function StaffPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');

  const filteredStaff = staffMembers.filter(staff => {
    const matchesSearch = staff.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = selectedRole === 'all' || staff.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  const staffByRole = {
    security: staffMembers.filter(s => s.role === 'security').length,
    server: staffMembers.filter(s => s.role === 'server').length,
    medical: staffMembers.filter(s => s.role === 'medical').length,
    manager: staffMembers.filter(s => s.role === 'manager').length,
  };

  return (
    <div className={styles.page}>
      {/* Header */}
      <motion.div
        className={styles.header}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className={styles.headerLeft}>
          <h1>Gestion du Staff</h1>
          <span className={styles.staffCount}>
            {staffMembers.length} membres en service
          </span>
        </div>
        <button className={styles.addBtn}>
          <Plus size={18} />
          Ajouter un membre
        </button>
      </motion.div>

      {/* Role Stats */}
      <motion.div
        className={styles.roleStats}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        {Object.entries(roleConfig).map(([key, config], index) => {
          const Icon = config.icon;
          return (
            <motion.div
              key={key}
              className={`${styles.roleStat} ${selectedRole === key ? styles.selected : ''}`}
              style={{ '--role-color': config.color }}
              onClick={() => setSelectedRole(selectedRole === key ? 'all' : key)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className={styles.roleIcon}>
                <Icon size={22} />
              </div>
              <div className={styles.roleInfo}>
                <span className={styles.roleCount}>{staffByRole[key]}</span>
                <span className={styles.roleLabel}>{config.label}</span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Search & Filters */}
      <motion.div
        className={styles.filters}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className={styles.searchBar}>
          <Search size={18} />
          <input
            type="text"
            placeholder="Rechercher un membre..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button className={styles.filterBtn}>
          <Filter size={16} />
          Filtres
        </button>
      </motion.div>

      {/* Staff List */}
      <motion.div
        className={styles.staffList}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className={styles.listHeader}>
          <span>Membre</span>
          <span>Rôle</span>
          <span>Zone</span>
          <span>Statut</span>
          <span>Actions</span>
        </div>

        {filteredStaff.map((staff, index) => {
          const role = roleConfig[staff.role];
          const status = statusConfig[staff.status];
          const Icon = role.icon;

          return (
            <motion.div
              key={staff.id}
              className={styles.staffRow}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <div className={styles.staffMember}>
                <div
                  className={styles.staffAvatar}
                  style={{ '--avatar-color': role.color }}
                >
                  {staff.name.split(' ').map(n => n[0]).join('')}
                </div>
                <span className={styles.staffName}>{staff.name}</span>
              </div>

              <div className={styles.staffRole}>
                <Icon size={16} style={{ color: role.color }} />
                <span>{role.label}</span>
              </div>

              <div className={styles.staffZone}>
                <MapPin size={14} />
                <span>{staff.zone}</span>
              </div>

              <div className={styles.staffStatus}>
                <span
                  className={styles.statusDot}
                  style={{ background: status.color }}
                />
                <span style={{ color: status.color }}>{status.label}</span>
              </div>

              <div className={styles.staffActions}>
                <button className={styles.actionBtn} title="Appeler">
                  <Phone size={16} />
                </button>
                <button className={styles.actionBtn} title="Localiser">
                  <MapPin size={16} />
                </button>
                <button className={styles.actionBtn}>
                  <MoreVertical size={16} />
                </button>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
