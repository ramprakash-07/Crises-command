export type NavView = 'dashboard' | 'incidents' | 'map' | 'resources' | 'analytics' | 'users' | 'settings';

export type IncidentSeverity = 'critical' | 'warning' | 'info';

export type IncidentStatus = 'ACTIVE' | 'IN PROGRESS' | 'RESOLVED';

export type IncidentType = 'Industrial Fire' | 'Flash Flood' | 'Minor Medical' | 'Facility Breach' | 'Comms Relay Offline' | 'Power Grid Instability' | 'Mass Casualty Incident' | 'Cyber Security Breach' | 'Chemical Leak';

export interface Incident {
  id: string;
  type: IncidentType;
  title: string;
  location: string;
  zone: string;
  status: IncidentStatus;
  severity: number; // 1 - 100
  affectedPeople: number;
  reportedTime: string;
  description: string;
  coordinates: { x: number; y: number }; // percentage positioning on map
  aiSuggestedAction?: string[];
  timeline: {
    title: string;
    time: string;
    source: string;
    status: 'completed' | 'active' | 'pending';
  }[];
}

export interface AlertItem {
  id: string;
  title: string;
  severity: IncidentSeverity;
  location: string;
  timeAgo: string;
  icon: string;
}

export interface ResourceUnit {
  id: string;
  name: string;
  type: 'AMBULANCE' | 'FIRE' | 'MED' | 'SHELTER';
  zone: string;
  status: 'AVAILABLE' | 'DEPLOYED' | 'MAINTENANCE';
  capacityPct?: number;
}

export interface ZoneCapacity {
  id: string;
  name: string;
  utilizationPct: number;
  status: 'normal' | 'warning' | 'critical';
}

export interface AIProtocolResponse {
  incidentId: string;
  severityScore: number;
  recommendedActions: string[];
  hazmatRequired: boolean;
  evacuationRecommended: boolean;
  summary: string;
}
