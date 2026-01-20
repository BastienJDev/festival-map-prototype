import { motion } from 'framer-motion';
import {
  Users,
  TrendingUp,
  Clock,
  AlertTriangle,
  Smile,
  Activity
} from 'lucide-react';
import { liveStats, attendanceData, zoneDistribution } from '../data/festivalData';
import InteractiveMap from '../components/InteractiveMap';
import StatsCard from '../components/StatsCard';
import AlertsList from '../components/AlertsList';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  return (
    <div className={styles.dashboard}>
      {/* Stats Row */}
      <motion.div
        className={styles.statsRow}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <StatsCard
          icon={Users}
          label="Connectés"
          value={liveStats.connectedUsers.toLocaleString()}
          trend={liveStats.growth}
          color="#e94560"
          delay={0}
        />
        <StatsCard
          icon={Activity}
          label="Pic du jour"
          value={liveStats.peakUsers.toLocaleString()}
          subValue="à 23h"
          color="#4facfe"
          delay={0.1}
        />
        <StatsCard
          icon={Clock}
          label="Durée moyenne"
          value={liveStats.avgDuration}
          trend={15}
          color="#00d9a5"
          delay={0.2}
        />
        <StatsCard
          icon={Smile}
          label="Satisfaction"
          value={`${liveStats.satisfaction}%`}
          color="#f5af19"
          delay={0.3}
        />
      </motion.div>

      {/* Main Content */}
      <div className={styles.mainContent}>
        {/* Left Column - Map */}
        <motion.div
          className={styles.mapSection}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className={styles.sectionHeader}>
            <h2>Carte en temps réel</h2>
            <div className={styles.mapControls}>
              <button className={styles.controlBtn}>
                <Users size={16} />
                Utilisateurs
              </button>
              <button className={`${styles.controlBtn} ${styles.active}`}>
                Affluence
              </button>
            </div>
          </div>
          <InteractiveMap showUsers={true} />
        </motion.div>

        {/* Right Column */}
        <div className={styles.rightColumn}>
          {/* Attendance Chart */}
          <motion.div
            className={styles.chartCard}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3>Affluence en temps réel</h3>
            <div className={styles.chart}>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={attendanceData}>
                  <defs>
                    <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#e94560" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#e94560" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="hour"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
                    tickFormatter={(value) => `${value / 1000}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      background: 'rgba(26, 26, 46, 0.95)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                    }}
                    labelStyle={{ color: 'white', fontWeight: 600 }}
                    itemStyle={{ color: '#e94560' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="users"
                    stroke="#e94560"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorUsers)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Zone Distribution */}
          <motion.div
            className={styles.chartCard}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3>Répartition par zone</h3>
            <div className={styles.pieContainer}>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie
                    data={zoneDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {zoneDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: 'rgba(26, 26, 46, 0.95)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className={styles.pieLegend}>
                {zoneDistribution.slice(0, 4).map((item) => (
                  <div key={item.name} className={styles.legendItem}>
                    <span
                      className={styles.legendDot}
                      style={{ background: item.color }}
                    />
                    <span className={styles.legendLabel}>{item.name}</span>
                    <span className={styles.legendValue}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Alerts */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <AlertsList limit={3} />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
