
export enum ThreatSeverity {
  CRITICAL = 'Critical',
  HIGH = 'High',
  MEDIUM = 'Medium',
  LOW = 'Low',
  INFO = 'Informational',
}

export interface GeoLocation {
  country: string;
  city: string;
  latitude: number;
  longitude: number;
}

export interface ThreatEvent {
  id: string;
  timestamp: string;
  source: string;
  type: string;
  description: string;
  severity: ThreatSeverity;
  riskScore: number;
  sourceIp: string;
  destinationIp: string;
  geolocation: GeoLocation;
  mitreTTPs: string[];
  threatActor: string;
  incidentId: string;
}

export interface Incident {
  id: string;
  title: string;
  events: ThreatEvent[];
  firstSeen: string;
  lastSeen: string;
  riskScore: number;
  severity: ThreatSeverity;
  mitreTTPs: string[];
  threatActors: string[];
}
