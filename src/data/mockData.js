// ===== KINETIC LENS — MOCK DATA =====

export const players = [
  {
    id: 'P07',
    name: 'Marcus Vane',
    number: '07',
    position: 'Forward',
    image: '/images/player_marcus_vane_1775630601631.png',
    efficiency: 98.4,
    minutesPlayed: '32.4m',
    distance: '8.2km',
    status: 'active',
    speed: 34.2,
    stamina: 87,
    agility: 92,
    accuracy: 85,
    passing: 78,
    positioning: 90
  },
  {
    id: 'P25',
    name: 'Elena Rossi',
    number: '25',
    position: 'Midfielder',
    image: '/images/player_elena_rossi_1775630620621.png',
    efficiency: 88.2,
    minutesPlayed: '28.1m',
    distance: '7.6km',
    status: 'active',
    speed: 29.8,
    stamina: 91,
    agility: 88,
    accuracy: 93,
    passing: 95,
    positioning: 82,
    injured: true,
    injuredDays: 12
  },
  {
    id: 'P14',
    name: 'Leo Thorne',
    number: '14',
    position: 'Defender',
    image: '/images/player_leo_thorne_1775630637105.png',
    efficiency: 92.1,
    minutesPlayed: '28.5m',
    distance: '6.9km',
    status: 'active',
    speed: 31.5,
    stamina: 84,
    agility: 76,
    accuracy: 72,
    passing: 81,
    positioning: 95
  },
  {
    id: 'P01',
    name: 'Kimi Sato',
    number: '01',
    position: 'Goalkeeper',
    image: '/images/player_kimi_sato_1775630656755.png',
    efficiency: 76.8,
    minutesPlayed: '18.2m',
    distance: '2.1km',
    status: 'active',
    speed: 18.4,
    stamina: 95,
    agility: 89,
    accuracy: 82,
    passing: 65,
    positioning: 97
  },
  {
    id: 'P44',
    name: 'Jordan Moss',
    number: '44',
    position: 'Midfielder',
    image: '/images/player_jordan_moss_1775630675382.png',
    efficiency: 84.2,
    minutesPlayed: '36.1m',
    distance: '9.4km',
    status: 'active',
    speed: 33.7,
    stamina: 72,
    agility: 80,
    accuracy: 77,
    passing: 88,
    positioning: 79
  },
  {
    id: 'P09',
    name: 'Sarah Chen',
    number: '09',
    position: 'Forward',
    image: '/images/player_sarah_chen_1775630693935.png',
    efficiency: 91.5,
    minutesPlayed: '30.7m',
    distance: '8.8km',
    status: 'active',
    speed: 35.1,
    stamina: 82,
    agility: 94,
    accuracy: 89,
    passing: 83,
    positioning: 86
  }
];

export const matches = [
  {
    id: 'm1',
    date: 'OCT 14, 2024',
    venue: 'ALLIANZ ARENA',
    competition: 'REGIONAL CHAMPIONSHIP FINAL',
    home: { name: 'TITANS FC', logo: '⚡' },
    away: { name: 'IRON GUARD', logo: '🛡️' },
    scoreHome: 3,
    scoreAway: 1,
    result: 'VICTORY',
    possession: 62,
    passAccuracy: 88,
    xg: 2.45,
    fullAnalysis: true,
    highlights: ['Hat-trick by Marcus Vane', '88% pass accuracy', 'Clean sheet until 78\'']
  },
  {
    id: 'm2',
    date: 'OCT 8, 2024',
    venue: 'EMIRATES STADIUM',
    competition: 'PREMIERE DIVISION WEEK 12',
    home: { name: 'TITANS FC', logo: '⚡' },
    away: { name: 'NORTH LIONS', logo: '🦁' },
    scoreHome: 2,
    scoreAway: 2,
    result: 'DRAW',
    possession: 48,
    passAccuracy: 76,
    xg: 1.82,
    fullAnalysis: false
  },
  {
    id: 'm3',
    date: 'OCT 1, 2024',
    venue: 'STAMFORD BRIDGE',
    competition: 'PREMIERE DIVISION WEEK 11',
    home: { name: 'TITANS FC', logo: '⚡' },
    away: { name: 'CITY UNITED', logo: '🏙️' },
    scoreHome: 4,
    scoreAway: 0,
    result: 'VICTORY',
    possession: 71,
    passAccuracy: 91,
    xg: 3.21,
    fullAnalysis: true
  },
  {
    id: 'm4',
    date: 'SEP 24, 2024',
    venue: 'OLD TRAFFORD',
    competition: 'PREMIERE DIVISION WEEK 10',
    home: { name: 'RED STORM', logo: '🌪️' },
    away: { name: 'TITANS FC', logo: '⚡' },
    scoreHome: 1,
    scoreAway: 2,
    result: 'VICTORY',
    possession: 55,
    passAccuracy: 83,
    xg: 2.08,
    fullAnalysis: false
  }
];

export const events = [
  { time: '00:14', type: 'shot', title: 'SHOT DETECTED (P7)', detail: 'High-velocity strike detected. xG value: 0.34. Target: Bottom Left.', severity: 'high' },
  { time: '00:09', type: 'foul', title: 'FOUL DETECTED', detail: 'Contact in midfield Zone 3c. VAR Check initiated to engine.', severity: 'medium' },
  { time: '00:06', type: 'interception', title: 'INTERCEPTION', detail: 'Ball seized from zone by defender Leo. Position reset to backhands.', severity: 'low' },
  { time: '00:02', type: 'offside', title: 'OFFSIDE WARNING', detail: 'Processing image-based offside check. Marginal margin detected. AI confidence: 94%.', severity: 'warning' }
];

export const savedPlays = [
  { name: 'Quick Counter Attack', created: 'Yesterday, 09:04', id: 'sp1' },
  { name: 'Zone 3 Pressing', created: 'Created by Coach L.', id: 'sp2' },
  { name: 'Corner: Defensive Set', created: 'Standard Set-up', id: 'sp3' }
];

export const formations = ['4 · 3 · 3', '3 · 5 · 2', '4 · 4 · 2', '5 · 3 · 2'];

export const timelineEntries = [
  { date: 'OCT 12', day: 'Sat', title: 'Titans FC vs Iron Guard', sub: 'PREMIERE DIVISION WEEK 12 · 3:1 FINAL', hasInsights: true },
  { date: 'OCT 05', day: 'Sat', title: 'Titans FC vs City United', sub: 'PREMIERE DIVISION · 0 · 1 FINAL', hasInsights: true },
  { date: 'SEP 28', day: 'Wed', title: 'Titans FC vs Red Storm', sub: 'CHAMPIONS CUP QF · 2:1 FINAL', hasInsights: true },
  { date: 'SEP 21', day: 'Sat', title: 'Titans FC vs Eagle SC', sub: 'PREMIERE DIVISION WEEK 9 · 1:0 FINAL', hasInsights: false }
];

export const telemetry = {
  possession: 62,
  xg: 1.84,
  avgPassVelocity: 14.2,
  distanceCovered: 8.42,
  maxSprint: 36.1,
  passAccuracy: 92,
  fatigueLevel: 'CRIT'
};

export const fatigueData = {
  labels: ['0\'', '15\'', '30\'', '45\'', '60\'', '75\'', '90\''],
  fatigue: [12, 18, 28, 35, 52, 68, 78],
  heartRate: [72, 85, 102, 118, 135, 148, 162],
  players: {
    'L. Smith (D1/LD)': { fatigue: [12, 18, 28, 35, 52, 68, 78], heartRate: [72, 85, 102, 118, 135, 148, 162] },
    'A. Harper (D2/LW)': { fatigue: [10, 15, 22, 30, 45, 55, 65], heartRate: [68, 78, 92, 105, 120, 138, 150] }
  }
};

export const velocityData = {
  labels: Array.from({ length: 20 }, (_, i) => `${i * 4.5}'`),
  values: [12, 15, 18, 14, 22, 28, 34, 31, 26, 19, 24, 30, 34.2, 28, 22, 18, 25, 29, 32, 27]
};

export const intelligenceTable = [
  { name: 'Marcus Vane', efficiency: '87%', stamina: 'HIGH', speed: '8.4kph', distance: '11.2km' },
  { name: 'David Veron', efficiency: '75%', stamina: 'MED', speed: '7.1kph', distance: '10.8km' },
  { name: 'Sarah Lunt', efficiency: '92%', stamina: 'HIGH', speed: '9.2kph', distance: '12.1km' }
];
