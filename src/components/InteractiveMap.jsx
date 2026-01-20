import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useDragControls } from 'framer-motion';
import {
  Music,
  Beer,
  UtensilsCrossed,
  Crown,
  DoorOpen,
  ShowerHead,
  Cross,
  TreeDeciduous,
  Wine,
  Users,
  X,
  Navigation,
  Clock,
  MapPin,
  Zap,
  ChevronUp,
  Compass,
  Minus,
  Plus,
  LocateFixed,
  Share2,
  Heart
} from 'lucide-react';
import { zones, connectedUsers, staffMembers } from '../data/festivalData';
import styles from './InteractiveMap.module.css';

const iconMap = {
  music: Music,
  beer: Beer,
  wine: Wine,
  utensils: UtensilsCrossed,
  crown: Crown,
  'door-open': DoorOpen,
  restroom: ShowerHead,
  'first-aid': Cross,
  tree: TreeDeciduous,
};

export default function InteractiveMap({ showStaff = false, showUsers = true, fullscreen = false }) {
  const [selectedZone, setSelectedZone] = useState(null);
  const [userPositions, setUserPositions] = useState(connectedUsers);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [showSheet, setShowSheet] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const mapRef = useRef(null);
  const lastTouchRef = useRef(null);

  // Simulate user movement
  useEffect(() => {
    const interval = setInterval(() => {
      setUserPositions(prev =>
        prev.map(user => ({
          ...user,
          x: Math.max(5, Math.min(95, user.x + (Math.random() - 0.5) * 1.5)),
          y: Math.max(15, Math.min(85, user.y + (Math.random() - 0.5) * 1.5)),
        }))
      );
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const getAttendanceLevel = (zone) => {
    if (!zone.capacity) return 'normal';
    const ratio = zone.currentAttendance / zone.capacity;
    if (ratio > 0.9) return 'critical';
    if (ratio > 0.7) return 'busy';
    if (ratio > 0.4) return 'moderate';
    return 'calm';
  };

  const getStatusColor = (level) => {
    switch (level) {
      case 'critical': return '#FF3B5C';
      case 'busy': return '#FFB800';
      case 'moderate': return '#00D9A5';
      default: return '#4FACFE';
    }
  };

  const getStatusLabel = (level) => {
    switch (level) {
      case 'critical': return 'Très fréquenté';
      case 'busy': return 'Fréquenté';
      case 'moderate': return 'Modéré';
      default: return 'Calme';
    }
  };

  const handleZoneClick = (zone) => {
    setSelectedZone(zone);
    setShowSheet(true);
  };

  const handleZoom = (delta) => {
    setScale(prev => Math.max(0.5, Math.min(3, prev + delta)));
  };

  const resetView = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  const filteredZones = activeFilter === 'all'
    ? zones
    : zones.filter(z => z.type === activeFilter);

  const filters = [
    { id: 'all', label: 'Tout', icon: Compass },
    { id: 'stage', label: 'Scènes', icon: Music },
    { id: 'bar', label: 'Bars', icon: Beer },
    { id: 'food', label: 'Food', icon: UtensilsCrossed },
    { id: 'service', label: 'Services', icon: MapPin },
  ];

  return (
    <div className={`${styles.mapWrapper} ${fullscreen ? styles.fullscreen : ''}`}>
      {/* Filter Pills */}
      <div className={styles.filterBar}>
        <div className={styles.filterScroll}>
          {filters.map(filter => {
            const Icon = filter.icon;
            return (
              <button
                key={filter.id}
                className={`${styles.filterPill} ${activeFilter === filter.id ? styles.active : ''}`}
                onClick={() => setActiveFilter(filter.id)}
              >
                <Icon size={16} />
                <span>{filter.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Map Container */}
      <div className={styles.mapContainer} ref={mapRef}>
        <motion.div
          className={styles.mapContent}
          style={{
            scale,
            x: position.x,
            y: position.y,
          }}
          drag
          dragConstraints={{ left: -200, right: 200, top: -200, bottom: 200 }}
          dragElastic={0.1}
          onDragStart={() => setIsDragging(true)}
          onDragEnd={() => setIsDragging(false)}
        >
          {/* Map Background - Beach/Festival grounds */}
          <div className={styles.mapBackground}>
            {/* Sand texture */}
            <div className={styles.sandTexture} />

            {/* Ocean/Water area at top */}
            <div className={styles.waterArea}>
              <div className={styles.waterGradient} />
              <div className={styles.waveContainer}>
                <svg className={styles.waves} viewBox="0 0 1440 100" preserveAspectRatio="none">
                  <path
                    className={styles.wave1}
                    d="M0,50 C150,90 350,10 500,50 C650,90 800,10 1000,50 C1150,90 1300,10 1440,50 L1440,100 L0,100 Z"
                  />
                  <path
                    className={styles.wave2}
                    d="M0,60 C200,100 400,20 600,60 C800,100 1000,20 1200,60 C1350,90 1400,40 1440,60 L1440,100 L0,100 Z"
                  />
                </svg>
              </div>
              <span className={styles.waterLabel}>
                <span className={styles.waterIcon}>🌊</span>
                Mer Méditerranée
              </span>
            </div>

            {/* Decorative elements */}
            <div className={styles.palmTree} style={{ left: '5%', top: '25%' }}>🌴</div>
            <div className={styles.palmTree} style={{ left: '92%', top: '35%' }}>🌴</div>
            <div className={styles.palmTree} style={{ left: '15%', top: '75%' }}>🌴</div>
            <div className={styles.palmTree} style={{ left: '85%', top: '80%' }}>🌴</div>

            {/* Paths */}
            <svg className={styles.pathsSvg} viewBox="0 0 100 100" preserveAspectRatio="none">
              <path
                className={styles.mainPath}
                d="M50 95 L50 65 L55 50 L50 30 L50 15"
                fill="none"
              />
              <path
                className={styles.mainPath}
                d="M20 60 L35 50 L65 50 L80 40"
                fill="none"
              />
              <path
                className={styles.secondaryPath}
                d="M50 65 L30 75"
                fill="none"
              />
              <path
                className={styles.secondaryPath}
                d="M55 50 L75 55"
                fill="none"
              />
            </svg>
          </div>

          {/* Zones */}
          {filteredZones.map((zone) => {
            const Icon = iconMap[zone.icon] || Music;
            const level = getAttendanceLevel(zone);
            const isSelected = selectedZone?.id === zone.id;

            return (
              <motion.button
                key={zone.id}
                className={`${styles.zoneMarker} ${styles[zone.type]} ${isSelected ? styles.selected : ''} ${styles[level]}`}
                style={{
                  left: `${zone.x}%`,
                  top: `${zone.y}%`,
                  '--zone-color': zone.color,
                }}
                onClick={() => !isDragging && handleZoneClick(zone)}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: Math.random() * 0.3 }}
              >
                <div className={styles.markerContent}>
                  <div className={styles.markerIcon}>
                    <Icon size={20} strokeWidth={2.5} />
                  </div>
                  <div className={styles.markerInfo}>
                    <span className={styles.markerName}>{zone.name}</span>
                    {zone.capacity && (
                      <span className={styles.markerStatus} style={{ color: getStatusColor(level) }}>
                        <span className={styles.statusDot} style={{ background: getStatusColor(level) }} />
                        {getStatusLabel(level)}
                      </span>
                    )}
                  </div>
                </div>
                {level === 'critical' && (
                  <div className={styles.pulseRing} />
                )}
              </motion.button>
            );
          })}

          {/* User markers (friends) */}
          {showUsers && userPositions.map((user) => (
            <motion.div
              key={user.id}
              className={styles.friendMarker}
              style={{
                left: `${user.x}%`,
                top: `${user.y}%`,
              }}
              animate={{
                x: [0, 3, -3, 0],
                y: [0, -3, 3, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className={styles.friendAvatar} style={{ background: user.color }}>
                {user.avatar}
              </div>
              <div className={styles.friendPing} style={{ borderColor: user.color }} />
              <span className={styles.friendName}>{user.name}</span>
            </motion.div>
          ))}

          {/* Staff markers */}
          {showStaff && staffMembers.map((staff) => (
            <motion.div
              key={staff.id}
              className={`${styles.staffMarker} ${staff.status === 'intervention' ? styles.alert : ''}`}
              style={{
                left: `${staff.x}%`,
                top: `${staff.y}%`,
              }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            >
              <div className={styles.staffBadge}>
                {staff.role === 'security' && '🛡️'}
                {staff.role === 'medical' && '⚕️'}
                {staff.role === 'manager' && '👔'}
                {staff.role === 'server' && '🍸'}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Map Controls */}
        <div className={styles.mapControls}>
          <button className={styles.controlBtn} onClick={() => handleZoom(0.25)}>
            <Plus size={20} />
          </button>
          <button className={styles.controlBtn} onClick={() => handleZoom(-0.25)}>
            <Minus size={20} />
          </button>
          <button className={styles.controlBtn} onClick={resetView}>
            <LocateFixed size={20} />
          </button>
        </div>

        {/* Live indicator */}
        <div className={styles.liveIndicator}>
          <span className={styles.liveDot} />
          <span>Live</span>
        </div>
      </div>

      {/* Bottom Sheet */}
      <AnimatePresence>
        {showSheet && selectedZone && (
          <>
            <motion.div
              className={styles.overlay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSheet(false)}
            />
            <motion.div
              className={styles.bottomSheet}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.5 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 100) setShowSheet(false);
              }}
            >
              <div className={styles.sheetHandle} />

              <div className={styles.sheetHeader}>
                <div
                  className={styles.sheetIcon}
                  style={{ background: `linear-gradient(135deg, ${selectedZone.color}, ${selectedZone.color}dd)` }}
                >
                  {(() => {
                    const Icon = iconMap[selectedZone.icon] || Music;
                    return <Icon size={28} />;
                  })()}
                </div>
                <div className={styles.sheetTitle}>
                  <h2>{selectedZone.name}</h2>
                  <span className={styles.sheetType}>{selectedZone.type}</span>
                </div>
                <button className={styles.closeSheet} onClick={() => setShowSheet(false)}>
                  <X size={24} />
                </button>
              </div>

              {selectedZone.capacity && (
                <div className={styles.crowdSection}>
                  <div className={styles.crowdHeader}>
                    <Users size={18} />
                    <span>Affluence actuelle</span>
                  </div>
                  <div className={styles.crowdStats}>
                    <div className={styles.crowdNumber}>
                      <span className={styles.crowdValue}>{selectedZone.currentAttendance?.toLocaleString()}</span>
                      <span className={styles.crowdMax}>/ {selectedZone.capacity?.toLocaleString()}</span>
                    </div>
                    <div
                      className={styles.crowdBadge}
                      style={{
                        background: `${getStatusColor(getAttendanceLevel(selectedZone))}20`,
                        color: getStatusColor(getAttendanceLevel(selectedZone))
                      }}
                    >
                      <Zap size={14} />
                      {getStatusLabel(getAttendanceLevel(selectedZone))}
                    </div>
                  </div>
                  <div className={styles.crowdBar}>
                    <motion.div
                      className={styles.crowdFill}
                      initial={{ width: 0 }}
                      animate={{ width: `${(selectedZone.currentAttendance / selectedZone.capacity) * 100}%` }}
                      style={{ background: getStatusColor(getAttendanceLevel(selectedZone)) }}
                    />
                  </div>
                </div>
              )}

              {selectedZone.program && (
                <div className={styles.programSection}>
                  <div className={styles.programHeader}>
                    <Clock size={18} />
                    <span>Programme</span>
                  </div>
                  <div className={styles.programList}>
                    {selectedZone.program.map((item, i) => (
                      <div
                        key={i}
                        className={`${styles.programItem} ${styles[item.status]}`}
                      >
                        <span className={styles.programTime}>{item.time}</span>
                        <div className={styles.programContent}>
                          <span className={styles.programArtist}>{item.artist}</span>
                          {item.status === 'live' && (
                            <span className={styles.nowPlaying}>
                              <span className={styles.nowDot} />
                              En cours
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className={styles.sheetActions}>
                <button className={styles.actionPrimary}>
                  <Navigation size={18} />
                  <span>Y aller</span>
                </button>
                <button className={styles.actionSecondary}>
                  <Heart size={18} />
                </button>
                <button className={styles.actionSecondary}>
                  <Share2 size={18} />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
