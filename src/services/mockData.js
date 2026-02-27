// Données simulées pour le prototype
export const mockData = {
  kpis: {
    sinr: [12, 15, 18, 14, 16, 19, 17],
    jitter: [5, 8, 6, 7, 9, 4, 6],
    packetLoss: [0.5, 0.8, 0.3, 0.6, 0.4, 0.7, 0.2],
    score: [85, 92, 78, 88, 95, 82, 89],
  },
  
  zones: [
    { name: 'Zone A', congestion: 85, complaints: 12, score: 92 },
    { name: 'Zone B', congestion: 72, complaints: 8, score: 88 },
    { name: 'Zone C', congestion: 45, complaints: 5, score: 95 },
    { name: 'Zone D', congestion: 93, complaints: 15, score: 76 },
    { name: 'Zone E', congestion: 38, complaints: 3, score: 98 },
  ],
  
  cells: [
    { id: 'CELL001', zone: 'A', sinr: 18, jitter: 4, packetLoss: 0.3, users: 45, score: 92 },
    { id: 'CELL002', zone: 'A', sinr: 15, jitter: 6, packetLoss: 0.5, users: 38, score: 85 },
    { id: 'CELL003', zone: 'B', sinr: 12, jitter: 8, packetLoss: 0.8, users: 52, score: 78 },
    { id: 'CELL004', zone: 'C', sinr: 20, jitter: 3, packetLoss: 0.2, users: 28, score: 96 },
  ],
  
  users: [
    { id: 'USER001', name: 'User 1', score: 92, sinr: 18, zone: 'A' },
    { id: 'USER002', name: 'User 2', score: 78, sinr: 12, zone: 'B' },
    { id: 'USER003', name: 'User 3', score: 95, sinr: 20, zone: 'C' },
  ],
  
  complaints: [
    { id: 1, zone: 'A', type: 'Connexion lente', date: '2024-01-15', status: 'En cours' },
    { id: 2, zone: 'B', type: 'Coupures fréquentes', date: '2024-01-14', status: 'Résolu' },
    { id: 3, zone: 'D', type: 'Débit insuffisant', date: '2024-01-15', status: 'En cours' },
  ],
  
  historicalData: {
    labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
    scores: [85, 88, 82, 89, 92, 87, 90],
    sinr: [15, 17, 14, 18, 16, 19, 17],
    packetLoss: [0.5, 0.4, 0.6, 0.3, 0.4, 0.2, 0.3],
  },
};

// Fonction pour obtenir le top 3 des zones congestionnées
export const getTopCongestedZones = () => {
  return [...mockData.zones]
    .sort((a, b) => b.congestion - a.congestion)
    .slice(0, 3);
};

// Fonction pour obtenir le top 3 des plaintes
export const getTopComplaints = () => {
  return [...mockData.zones]
    .sort((a, b) => b.complaints - a.complaints)
    .slice(0, 3);
};

// Fonction pour obtenir le score moyen par zone
export const getAverageScoreByZone = (zone) => {
  const cellsInZone = mockData.cells.filter(cell => cell.zone === zone);
  if (cellsInZone.length === 0) return 0;
  const total = cellsInZone.reduce((sum, cell) => sum + cell.score, 0);
  return total / cellsInZone.length;
};