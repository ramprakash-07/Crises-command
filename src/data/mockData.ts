import { Incident, AlertItem, ResourceUnit, ZoneCapacity } from '../types';

export const INITIAL_INCIDENTS: Incident[] = [
  {
    id: 'INC-8492',
    type: 'Industrial Fire',
    title: 'Industrial Fire - Sector 4',
    location: 'Sector 4, Facility B',
    zone: 'Z-03',
    status: 'ACTIVE',
    severity: 92,
    affectedPeople: 1240,
    reportedTime: '10:14 AM',
    description: 'Structural failure following explosion in Chemical Facility B. High thermal radiation and potential toxic smoke dispersion toward residential sector 5.',
    coordinates: { x: 30, y: 35 },
    aiSuggestedAction: [
      '> EVACUATE SECTORS 3,4,5 IMMEDIATE.',
      '> DISPATCH HAZMAT TEAM ALPHA.',
      '> REROUTE VENTILATION SYS-A.'
    ],
    timeline: [
      { title: 'Reported', time: '10:14 AM', source: 'Auto-Sensor 09', status: 'completed' },
      { title: 'Units Deployed', time: '10:18 AM', source: 'Dispatcher 04', status: 'completed' },
      { title: 'Hazmat Containment', time: '10:25 AM', source: 'Team Alpha', status: 'active' },
      { title: 'On Scene', time: 'Pending Arrival', source: 'Unit FIRE-09', status: 'pending' }
    ]
  },
  {
    id: 'INC-8491',
    type: 'Flash Flood',
    title: 'Flash Flood Emergency',
    location: 'Lower Valley, R-9',
    zone: 'Z-02',
    status: 'IN PROGRESS',
    severity: 45,
    affectedPeople: 320,
    reportedTime: '08:45 AM',
    description: 'Dam spillway overflow causing rapid water accumulation in low-lying transit corridor R-9. Vehicle entrapment reported.',
    coordinates: { x: 70, y: 50 },
    aiSuggestedAction: [
      '> DEPLOY WATER RESCUE UNIT 02.',
      '> CLOSE TRANSIT ROUTE R-9.',
      '> ISSUE LOCALIZED CELLULAR ALERT.'
    ],
    timeline: [
      { title: 'Reported', time: '08:45 AM', source: 'Water Level Sensor', status: 'completed' },
      { title: 'Route Closed', time: '08:52 AM', source: 'Traffic Command', status: 'completed' },
      { title: 'Rescue Operations', time: '09:10 AM', source: 'Boat Crew 02', status: 'active' }
    ]
  },
  {
    id: 'INC-8490',
    type: 'Minor Medical',
    title: 'HQ Level 2 Medical Event',
    location: 'HQ, Level 2',
    zone: 'Z-01',
    status: 'RESOLVED',
    severity: 12,
    affectedPeople: 1,
    reportedTime: 'Yesterday',
    description: 'Single personnel faint in control room B. Paramedics dispatched and stabilized subject.',
    coordinates: { x: 20, y: 60 },
    aiSuggestedAction: [
      '> DISPATCH AMBULANCE AMB-104.',
      '> NOTIFY SECTOR MEDICAL OFFICER.'
    ],
    timeline: [
      { title: 'Reported', time: '04:12 PM', source: 'Manual Alarm', status: 'completed' },
      { title: 'Paramedics Arrived', time: '04:16 PM', source: 'AMB-104', status: 'completed' },
      { title: 'Resolved', time: '04:45 PM', source: 'Med Lead', status: 'completed' }
    ]
  },
  {
    id: 'INC-8489',
    type: 'Power Grid Instability',
    title: 'Substation Alpha Voltage Drop',
    location: 'Substation Alpha',
    zone: 'Z-04',
    status: 'ACTIVE',
    severity: 68,
    affectedPeople: 850,
    reportedTime: '15M AGO',
    description: 'Main transformer overload detected. Auxiliary backup generators running at 88% load.',
    coordinates: { x: 50, y: 25 },
    aiSuggestedAction: [
      '> SHED NON-ESSENTIAL INDUSTRIAL LOAD.',
      '> ENGAGE BATTERY STORAGE BUFFER B-4.'
    ],
    timeline: [
      { title: 'Grid Anomaly', time: '11:02 AM', source: 'SCADA Telemetry', status: 'completed' },
      { title: 'Technician Dispatched', time: '11:08 AM', source: 'Grid Control', status: 'active' }
    ]
  },
  {
    id: 'INC-8488',
    type: 'Facility Breach',
    title: 'Security Perimeter Breach - Sector 7',
    location: 'Perimeter Gate 3',
    zone: 'Z-01',
    status: 'IN PROGRESS',
    severity: 82,
    affectedPeople: 45,
    reportedTime: '30M AGO',
    description: 'Unidentified vehicle collided with perimeter sensor array. Security forces mobilized.',
    coordinates: { x: 80, y: 70 },
    aiSuggestedAction: [
      '> LOCKDOWN PERIMETER GATES 2 & 3.',
      '> DISPATCH TACTICAL UNIT BRAVO.'
    ],
    timeline: [
      { title: 'Sensor Alarm', time: '10:50 AM', source: 'Fence Radar', status: 'completed' },
      { title: 'Tactical Team En Route', time: '10:55 AM', source: 'Base Dispatch', status: 'active' }
    ]
  }
];

export const INITIAL_ALERTS: AlertItem[] = [
  {
    id: 'ALT-01',
    title: 'Structural Fire - Sector 4',
    severity: 'critical',
    location: 'Industrial Block B, Level 3',
    timeAgo: '2M AGO',
    icon: 'local_fire_department'
  },
  {
    id: 'ALT-02',
    title: 'Power Grid Instability',
    severity: 'warning',
    location: 'Substation Alpha',
    timeAgo: '15M AGO',
    icon: 'warning'
  },
  {
    id: 'ALT-03',
    title: 'Unit Deployment Route Update',
    severity: 'info',
    location: 'Convoy 7 -> Sector 2',
    timeAgo: '42M AGO',
    icon: 'info'
  },
  {
    id: 'ALT-04',
    title: 'Mass Casualty Incident',
    severity: 'critical',
    location: 'Transit Hub Delta',
    timeAgo: '1H AGO',
    icon: 'medical_services'
  },
  {
    id: 'ALT-05',
    title: 'Sensor Array Calibrated',
    severity: 'info',
    location: 'Perimeter Network',
    timeAgo: '2H AGO',
    icon: 'sensors'
  }
];

export const INITIAL_RESOURCES: ResourceUnit[] = [
  { id: 'AMB-104', name: 'AMB-104', type: 'AMBULANCE', zone: 'Z-01', status: 'AVAILABLE', capacityPct: 84 },
  { id: 'FIRE-09', name: 'FIRE-09', type: 'FIRE', zone: 'Z-03', status: 'DEPLOYED', capacityPct: 93 },
  { id: 'MED-T4', name: 'MED-T4', type: 'MED', zone: 'Z-02', status: 'DEPLOYED', capacityPct: 33 },
  { id: 'FIRE-12', name: 'FIRE-12', type: 'FIRE', zone: 'Z-01', status: 'AVAILABLE', capacityPct: 84 },
  { id: 'AMB-202', name: 'AMB-202', type: 'AMBULANCE', zone: 'Z-02', status: 'AVAILABLE', capacityPct: 84 },
  { id: 'MED-T1', name: 'MED-T1', type: 'MED', zone: 'Z-04', status: 'AVAILABLE', capacityPct: 33 },
  { id: 'HAZ-ALPHA', name: 'HAZ-ALPHA', type: 'FIRE', zone: 'Z-03', status: 'DEPLOYED', capacityPct: 93 },
  { id: 'SHELTER-01', name: 'SHELTER-01', type: 'SHELTER', zone: 'Z-01', status: 'AVAILABLE', capacityPct: 80 }
];

export const INITIAL_ZONES: ZoneCapacity[] = [
  { id: 'Z-01', name: 'Z-01 ALPHA', utilizationPct: 45, status: 'normal' },
  { id: 'Z-02', name: 'Z-02 BRAVO', utilizationPct: 78, status: 'warning' },
  { id: 'Z-03', name: 'Z-03 CHARLIE', utilizationPct: 92, status: 'critical' },
  { id: 'Z-04', name: 'Z-04 DELTA', utilizationPct: 22, status: 'normal' }
];
