// Festival Map Data
export const festivalInfo = {
  name: "Summer Vibes Festival",
  edition: "2026",
  dates: "12-14 Juillet 2026",
  location: "Marseille, France",
  status: "live", // live, upcoming, ended
};

// Zones du festival
export const zones = [
  {
    id: "main-stage",
    name: "Main Stage",
    type: "stage",
    capacity: 5000,
    currentAttendance: 3420,
    x: 50,
    y: 25,
    width: 25,
    height: 18,
    color: "#e94560",
    icon: "music",
    program: [
      { time: "20:00", artist: "DJ Alpha", status: "ended" },
      { time: "22:00", artist: "The Midnight", status: "live" },
      { time: "00:00", artist: "Headliner", status: "upcoming" },
    ],
  },
  {
    id: "scene-2",
    name: "Beach Stage",
    type: "stage",
    capacity: 2000,
    currentAttendance: 1203,
    x: 20,
    y: 55,
    width: 20,
    height: 15,
    color: "#4facfe",
    icon: "music",
    program: [
      { time: "19:00", artist: "Chill Waves", status: "ended" },
      { time: "21:30", artist: "Sunset Sessions", status: "live" },
      { time: "23:30", artist: "Deep House Collective", status: "upcoming" },
    ],
  },
  {
    id: "bar-nord",
    name: "Ocean Bar",
    type: "bar",
    capacity: 300,
    currentAttendance: 276,
    x: 75,
    y: 40,
    width: 12,
    height: 10,
    color: "#f5af19",
    icon: "beer",
  },
  {
    id: "bar-sud",
    name: "Sunset Lounge",
    type: "bar",
    capacity: 200,
    currentAttendance: 89,
    x: 10,
    y: 35,
    width: 10,
    height: 8,
    color: "#f5af19",
    icon: "wine",
  },
  {
    id: "food-court",
    name: "Food Village",
    type: "food",
    capacity: 500,
    currentAttendance: 234,
    x: 55,
    y: 65,
    width: 18,
    height: 12,
    color: "#00d9a5",
    icon: "utensils",
  },
  {
    id: "vip-area",
    name: "VIP Cabanas",
    type: "vip",
    capacity: 150,
    currentAttendance: 87,
    x: 80,
    y: 20,
    width: 15,
    height: 12,
    color: "#d4af37",
    icon: "crown",
  },
  {
    id: "entrance-main",
    name: "Entrance",
    type: "entrance",
    flowRate: 45,
    x: 50,
    y: 90,
    width: 15,
    height: 6,
    color: "#667eea",
    icon: "door-open",
  },
  {
    id: "wc-nord",
    name: "Restrooms North",
    type: "service",
    x: 88,
    y: 55,
    width: 8,
    height: 6,
    color: "#764ba2",
    icon: "restroom",
  },
  {
    id: "wc-sud",
    name: "Restrooms South",
    type: "service",
    x: 30,
    y: 80,
    width: 8,
    height: 6,
    color: "#764ba2",
    icon: "restroom",
  },
  {
    id: "medical",
    name: "Medical Point",
    type: "medical",
    x: 5,
    y: 70,
    width: 8,
    height: 8,
    color: "#ff4757",
    icon: "first-aid",
  },
  {
    id: "chill-zone",
    name: "Chill Garden",
    type: "relax",
    capacity: 400,
    currentAttendance: 156,
    x: 35,
    y: 35,
    width: 12,
    height: 15,
    color: "#00f2fe",
    icon: "tree",
  },
];

// Utilisateurs connectés (simulation)
export const connectedUsers = [
  { id: 1, name: "Marie", avatar: "M", x: 52, y: 28, zone: "main-stage", color: "#e94560" },
  { id: 2, name: "Thomas", avatar: "T", x: 76, y: 42, zone: "bar-nord", color: "#4facfe" },
  { id: 3, name: "Sophie", avatar: "S", x: 22, y: 57, zone: "scene-2", color: "#00d9a5" },
  { id: 4, name: "Lucas", avatar: "L", x: 57, y: 67, zone: "food-court", color: "#f5af19" },
  { id: 5, name: "Emma", avatar: "E", x: 82, y: 22, zone: "vip-area", color: "#d4af37" },
];

// Staff en service
export const staffMembers = [
  { id: 1, name: "Pierre Martin", role: "security", zone: "main-stage", x: 48, y: 30, status: "active" },
  { id: 2, name: "Julie Dupont", role: "security", zone: "entrance-main", x: 52, y: 88, status: "active" },
  { id: 3, name: "Marc Bernard", role: "security", zone: "bar-nord", x: 78, y: 38, status: "intervention" },
  { id: 4, name: "Sarah Leroy", role: "medical", zone: "medical", x: 7, y: 72, status: "active" },
  { id: 5, name: "David Chen", role: "manager", zone: "vip-area", x: 82, y: 24, status: "active" },
  { id: 6, name: "Laura Kim", role: "server", zone: "bar-nord", x: 74, y: 44, status: "active" },
];

// Alertes actives
export const alerts = [
  {
    id: 1,
    type: "critical",
    title: "Affluence critique",
    zone: "bar-nord",
    time: "14:32",
    status: "in_progress",
    assignee: "Marc Bernard",
  },
  {
    id: 2,
    type: "warning",
    title: "File d'attente longue",
    zone: "entrance-main",
    time: "14:15",
    status: "assigned",
    assignee: "Julie Dupont",
  },
  {
    id: 3,
    type: "info",
    title: "Demande assistance",
    zone: "chill-zone",
    time: "13:58",
    status: "resolved",
    assignee: "Sarah Leroy",
  },
];

// Statistiques temps réel
export const liveStats = {
  connectedUsers: 6234,
  peakUsers: 8432,
  avgDuration: "2h34",
  alerts: 3,
  satisfaction: 94,
  growth: 12,
};

// Données pour les graphiques
export const attendanceData = [
  { hour: "18h", users: 1200 },
  { hour: "19h", users: 2400 },
  { hour: "20h", users: 4100 },
  { hour: "21h", users: 5800 },
  { hour: "22h", users: 7200 },
  { hour: "23h", users: 8432 },
  { hour: "00h", users: 6234 },
];

export const zoneDistribution = [
  { name: "Main Stage", value: 3420, color: "#e94560" },
  { name: "Beach Stage", value: 1203, color: "#4facfe" },
  { name: "Food Village", value: 234, color: "#00d9a5" },
  { name: "Ocean Bar", value: 276, color: "#f5af19" },
  { name: "Chill Garden", value: 156, color: "#00f2fe" },
  { name: "VIP Cabanas", value: 87, color: "#d4af37" },
  { name: "Autres", value: 858, color: "#764ba2" },
];
