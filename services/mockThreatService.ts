import { ThreatEvent, ThreatSeverity, GeoLocation } from '../types';
import { MITRE_ATTACK_TACTICS, THREAT_ACTORS, THREAT_TYPES, DATA_SOURCES } from '../constants';

const listeners: Map<string, (event: ThreatEvent) => void> = new Map();
let intervalId: number | undefined;

// Mock geo locations for more realistic map data
const locations: GeoLocation[] = [
  { country: 'USA', city: 'Reston', latitude: 38.95, longitude: -77.35 },
  { country: 'Russia', city: 'Moscow', latitude: 55.75, longitude: 37.61 },
  { country: 'China', city: 'Beijing', latitude: 39.90, longitude: 116.40 },
  { country: 'North Korea', city: 'Pyongyang', latitude: 39.03, longitude: 125.75 },
  { country: 'Iran', city: 'Tehran', latitude: 35.68, longitude: 51.38 },
  { country: 'UK', city: 'London', latitude: 51.50, longitude: -0.12 },
  { country: 'Germany', city: 'Berlin', latitude: 52.52, longitude: 13.40 },
  { country: 'Brazil', city: 'São Paulo', latitude: -23.55, longitude: -46.63 }
];

const incidentTracker: Map<string, string[]> = new Map();

const getRandomElement = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const generateThreatEvent = (): ThreatEvent => {
  const riskScore = Math.floor(Math.random() * 100) + 1;
  let severity: ThreatSeverity;
  if (riskScore > 90) severity = ThreatSeverity.CRITICAL;
  else if (riskScore > 75) severity = ThreatSeverity.HIGH;
  else if (riskScore > 50) severity = ThreatSeverity.MEDIUM;
  else if (riskScore > 25) severity = ThreatSeverity.LOW;
  else severity = ThreatSeverity.INFO;

  const threatActor = getRandomElement(THREAT_ACTORS);
  let incidentId: string;

  // Correlate incidents based on threat actor
  if (incidentTracker.has(threatActor) && Math.random() > 0.3) {
      incidentId = getRandomElement(incidentTracker.get(threatActor)!);
  } else {
      incidentId = crypto.randomUUID();
      if (!incidentTracker.has(threatActor)) {
          incidentTracker.set(threatActor, []);
      }
      incidentTracker.get(threatActor)!.push(incidentId);
  }

  return {
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    source: getRandomElement(DATA_SOURCES),
    type: getRandomElement(THREAT_TYPES),
    description: `Detected ${severity.toLowerCase()} activity from ${threatActor}.`,
    severity,
    riskScore,
    sourceIp: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
    destinationIp: `10.0.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
    geolocation: getRandomElement(locations),
    mitreTTPs: [getRandomElement(MITRE_ATTACK_TACTICS)],
    threatActor,
    incidentId
  };
};

const startBroadcasting = () => {
  if (intervalId) return;
  intervalId = window.setInterval(() => {
    const event = generateThreatEvent();
    listeners.forEach(callback => callback(event));
  }, 1200); // Increased frequency
};

const stopBroadcasting = () => {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = undefined;
  }
};

export const subscribeToThreats = (callback: (event: ThreatEvent) => void): string => {
  // Use crypto for a more robust unique ID in browsers
  const id = crypto.randomUUID();
  listeners.set(id, callback);
  if (listeners.size > 0) {
    startBroadcasting();
  }
  return id;
};

export const unsubscribeFromThreats = (id: string): void => {
  listeners.delete(id);
  if (listeners.size === 0) {
    stopBroadcasting();
  }
};
