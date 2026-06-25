export const mockCar = {
  model: 'BYD Seal',
  batteryKwh: 82.5,
  rangeKm: 420,
  chargePct: 62,
  chargingPowerKw: 0,
  isCharging: false,
  batteryTempC: 28,
};

export const mockStations = [
  { id: '1', name: 'Svolt Mega Hub', operator: 'Svolt', connector: 'CCS2', powerKw: 150, tariff: 85, free: 3, total: 6, distanceKm: 1.2, status: 'available' },
  { id: '2', name: 'KMG EV Point', operator: 'KazMunayGas EV', connector: 'CCS2', powerKw: 60, tariff: 65, free: 0, total: 4, distanceKm: 2.5, status: 'busy' },
  { id: '3', name: 'Greenway Station', operator: 'Greenway', connector: 'AC Type 2', powerKw: 22, tariff: 50, free: 2, total: 3, distanceKm: 3.1, status: 'available' },
  { id: '4', name: 'Tesla Supercharger', operator: 'Tesla', connector: 'CCS2', powerKw: 250, tariff: 120, free: 5, total: 8, distanceKm: 4.8, status: 'available' },
  { id: '5', name: 'Zeekr EV Point', operator: 'Zeekr', connector: 'GB/T', powerKw: 180, tariff: 90, free: 1, total: 4, distanceKm: 6.3, status: 'available' },
];

export const mockSpending = {
  month: { charged: 18500, kwh: 285, saved: 12400, co2: 57 },
  quarter: { charged: 54200, kwh: 834, saved: 36800, co2: 167 },
  year: { charged: 198000, kwh: 3048, saved: 134500, co2: 610 },
};

export const mockSessions = [
  { id: '1', station: 'Svolt Mega Hub', date: '24 июня, 18:30', kwh: 45.2, amount: 3842 },
  { id: '2', station: 'Tesla Supercharger', date: '21 июня, 12:15', kwh: 30.0, amount: 3600 },
  { id: '3', station: 'Greenway Station', date: '18 июня, 09:40', kwh: 22.5, amount: 1125 },
  { id: '4', station: 'KMG EV Point', date: '15 июня, 16:00', kwh: 18.8, amount: 1222 },
  { id: '5', station: 'Svolt Mega Hub', date: '12 июня, 20:10', kwh: 50.0, amount: 4250 },
];

export const mockEco = {
  co2SavedKg: 610,
  treesEquivalent: 28,
  evKm: 12400,
  badges: [
    { id: 'start', icon: '🌱', title: 'Зелёный старт', desc: '100 км на EV', unlocked: true },
    { id: 'energy', icon: '⚡', title: 'Энергетик', desc: '500 кВт·ч заряжено', unlocked: true },
    { id: 'planet', icon: '🌍', title: 'Планета +1', desc: '200 кг CO₂ сэкономлено', unlocked: true },
    { id: 'master', icon: '🏆', title: 'EV Мастер', desc: '5 000 км на EV', unlocked: false },
  ],
};
