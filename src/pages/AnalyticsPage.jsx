import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  TrendingDown,
  Users,
  Clock,
  MapPin,
  Calendar,
  Download,
  RefreshCw
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { attendanceData, zoneDistribution } from '../data/festivalData';
import styles from './AnalyticsPage.module.css';

const hourlyData = [
  { hour: '18h', today: 1200, yesterday: 980 },
  { hour: '19h', today: 2400, yesterday: 2100 },
  { hour: '20h', today: 4100, yesterday: 3800 },
  { hour: '21h', today: 5800, yesterday: 5200 },
  { hour: '22h', today: 7200, yesterday: 6800 },
  { hour: '23h', today: 8432, yesterday: 7500 },
  { hour: '00h', today: 6234, yesterday: 5900 },
];

const zoneFlowData = [
  { name: 'Main Stage', inflow: 450, outflow: 380 },
  { name: 'Beach Stage', inflow: 280, outflow: 320 },
  { name: 'Ocean Bar', inflow: 520, outflow: 480 },
  { name: 'Food Village', inflow: 340, outflow: 310 },
  { name: 'VIP Cabanas', inflow: 80, outflow: 65 },
];

const peakData = [
  { time: '20:00', value: 4100 },
  { time: '21:00', value: 5800 },
  { time: '22:00', value: 7200 },
  { time: '23:00', value: 8432 },
  { time: '23:30', value: 8200 },
  { time: '00:00', value: 6234 },
];

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('today');

  const metrics = [
    {
      label: 'Utilisateurs totaux',
      value: '12,456',
      change: 18,
      icon: Users,
      color: '#e94560',
    },
    {
      label: 'Durée moyenne',
      value: '2h 34m',
      change: 12,
      icon: Clock,
      color: '#4facfe',
    },
    {
      label: 'Pic affluence',
      value: '8,432',
      subtext: 'à 23h00',
      icon: TrendingUp,
      color: '#00d9a5',
    },
    {
      label: 'Zones visitées',
      value: '4.2',
      subtext: 'en moyenne',
      icon: MapPin,
      color: '#f5af19',
    },
  ];

  return (
    <div className={styles.page}>
      {/* Header */}
      <motion.div
        className={styles.header}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className={styles.headerLeft}>
          <h1>Analytics</h1>
          <div className={styles.timeRangeTabs}>
            {['today', 'week', 'month', 'edition'].map((range) => (
              <button
                key={range}
                className={`${styles.tabBtn} ${timeRange === range ? styles.active : ''}`}
                onClick={() => setTimeRange(range)}
              >
                {range === 'today' && "Aujourd'hui"}
                {range === 'week' && 'Cette semaine'}
                {range === 'month' && 'Ce mois'}
                {range === 'edition' && 'Cette édition'}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.headerRight}>
          <button className={styles.refreshBtn}>
            <RefreshCw size={16} />
            Actualiser
          </button>
          <button className={styles.exportBtn}>
            <Download size={16} />
            Exporter PDF
          </button>
        </div>
      </motion.div>

      {/* Metrics Row */}
      <motion.div
        className={styles.metricsRow}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <motion.div
              key={metric.label}
              className={styles.metricCard}
              style={{ '--metric-color': metric.color }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <div className={styles.metricIcon}>
                <Icon size={22} />
              </div>
              <div className={styles.metricContent}>
                <span className={styles.metricLabel}>{metric.label}</span>
                <div className={styles.metricValueRow}>
                  <span className={styles.metricValue}>{metric.value}</span>
                  {metric.change && (
                    <span className={`${styles.metricChange} ${metric.change > 0 ? styles.positive : styles.negative}`}>
                      {metric.change > 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                      {Math.abs(metric.change)}%
                    </span>
                  )}
                </div>
                {metric.subtext && (
                  <span className={styles.metricSubtext}>{metric.subtext}</span>
                )}
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Charts Grid */}
      <div className={styles.chartsGrid}>
        {/* Main Chart - Attendance Comparison */}
        <motion.div
          className={`${styles.chartCard} ${styles.large}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className={styles.chartHeader}>
            <h3>Affluence comparée</h3>
            <div className={styles.chartLegend}>
              <span className={styles.legendItem}>
                <span className={styles.legendDot} style={{ background: '#e94560' }} />
                Aujourd'hui
              </span>
              <span className={styles.legendItem}>
                <span className={styles.legendDot} style={{ background: '#4facfe' }} />
                Hier
              </span>
            </div>
          </div>
          <div className={styles.chartBody}>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={hourlyData}>
                <defs>
                  <linearGradient id="todayGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#e94560" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#e94560" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="yesterdayGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4facfe" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#4facfe" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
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
                  tickFormatter={(v) => `${v / 1000}k`}
                />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(26, 26, 46, 0.95)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="today"
                  stroke="#e94560"
                  strokeWidth={3}
                  fill="url(#todayGradient)"
                />
                <Area
                  type="monotone"
                  dataKey="yesterday"
                  stroke="#4facfe"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  fill="url(#yesterdayGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Zone Flow Chart */}
        <motion.div
          className={styles.chartCard}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className={styles.chartHeader}>
            <h3>Flux par zone</h3>
          </div>
          <div className={styles.chartBody}>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={zoneFlowData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis
                  type="number"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
                />
                <YAxis
                  dataKey="name"
                  type="category"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 11 }}
                  width={80}
                />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(26, 26, 46, 0.95)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                  }}
                />
                <Bar dataKey="inflow" name="Entrées" fill="#00d9a5" radius={[0, 4, 4, 0]} />
                <Bar dataKey="outflow" name="Sorties" fill="#ff6b6b" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Peak Times */}
        <motion.div
          className={styles.chartCard}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className={styles.chartHeader}>
            <h3>Pics d'affluence</h3>
          </div>
          <div className={styles.chartBody}>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={peakData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis
                  dataKey="time"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
                  tickFormatter={(v) => `${v / 1000}k`}
                />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(26, 26, 46, 0.95)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#f5af19"
                  strokeWidth={3}
                  dot={{ fill: '#f5af19', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, fill: '#f5af19' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
