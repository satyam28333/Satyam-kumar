import { Bin, Alert, WasteRecord, Feedback } from './types';

export const INITIAL_BINS: Bin[] = [
  {
    id: 'SB-001',
    name: 'Central Park North',
    location: { lat: 40.7850, lng: -73.9682, address: 'Central Park West & 72nd St' },
    fillLevel: 85,
    openingStatus: 'closed',
    weight: 42.5,
    dryWasteCount: 124,
    wetWasteCount: 86,
    lastUpdated: new Date().toISOString(),
    status: 'needs_collection',
    batteryLevel: 92,
  },
  {
    id: 'SB-002',
    name: 'Main St Mall',
    location: { lat: 40.7812, lng: -73.9665, address: 'Main St & Commerce Ave' },
    fillLevel: 32,
    openingStatus: 'open',
    weight: 15.2,
    dryWasteCount: 45,
    wetWasteCount: 22,
    lastUpdated: new Date().toISOString(),
    status: 'active',
    batteryLevel: 45,
  },
  {
    id: 'SB-003',
    name: 'Tech Hub Plaza',
    location: { lat: 40.7831, lng: -73.9650, address: 'Silicon Way & Innovation Blvd' },
    fillLevel: 92,
    openingStatus: 'closed',
    weight: 58.1,
    dryWasteCount: 210,
    wetWasteCount: 145,
    lastUpdated: new Date().toISOString(),
    status: 'needs_collection',
    batteryLevel: 88,
  },
  {
    id: 'SB-004',
    name: 'South Bus Terminal',
    location: { lat: 40.7795, lng: -73.9698, address: 'Terminal Dr & Gate 4' },
    fillLevel: 15,
    openingStatus: 'closed',
    weight: 8.4,
    dryWasteCount: 12,
    wetWasteCount: 9,
    lastUpdated: new Date().toISOString(),
    status: 'active',
    batteryLevel: 12,
  },
  {
    id: 'SB-005',
    name: 'West Side Market',
    location: { lat: 40.7865, lng: -73.9712, address: 'West St & 85th Ave' },
    fillLevel: 55,
    openingStatus: 'closed',
    weight: 31.9,
    dryWasteCount: 88,
    wetWasteCount: 112,
    lastUpdated: new Date().toISOString(),
    status: 'active',
    batteryLevel: 76,
  },
  {
    id: 'SB-006',
    name: 'Library Square',
    location: { lat: 40.7825, lng: -73.9730, address: 'Bookshelf Row & Wisdom Ln' },
    fillLevel: 10,
    openingStatus: 'closed',
    weight: 4.2,
    dryWasteCount: 5,
    wetWasteCount: 3,
    lastUpdated: new Date().toISOString(),
    status: 'offline',
    batteryLevel: 0,
  }
];

export const MOCK_ALERTS: Alert[] = [
  {
    id: 'ALT-001',
    binId: 'SB-003',
    binName: 'Tech Hub Plaza',
    type: 'full',
    severity: 'high',
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(), // 45 mins ago
    resolved: false,
  },
  {
    id: 'ALT-002',
    binId: 'SB-001',
    binName: 'Central Park North',
    type: 'weight_exceeded',
    severity: 'medium',
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(), // 2 hrs ago
    resolved: false,
  },
  {
    id: 'ALT-003',
    binId: 'SB-004',
    binName: 'South Bus Terminal',
    type: 'battery_low',
    severity: 'low',
    timestamp: new Date(Date.now() - 1000 * 60 * 300).toISOString(), // 5 hrs ago
    resolved: false,
  }
];

export const MOCK_WASTE_HISTORY: WasteRecord[] = [
  { timestamp: '08:00', dry: 120, wet: 80 },
  { timestamp: '10:00', dry: 180, wet: 110 },
  { timestamp: '12:00', dry: 250, wet: 190 },
  { timestamp: '14:00', dry: 310, wet: 240 },
  { timestamp: '16:00', dry: 280, wet: 210 },
  { timestamp: '18:00', dry: 350, wet: 280 },
  { timestamp: '20:00', dry: 210, wet: 150 },
];

export const MOCK_FEEDBACK: Feedback[] = [
  {
    id: 'FB-001',
    binId: 'SB-001',
    binName: 'Central Park North',
    category: 'overflow',
    description: 'The bin is overflowing even though it says 85% full. Trash is scattered around.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    status: 'pending',
  },
  {
    id: 'FB-002',
    binId: 'SB-002',
    binName: 'Main St Mall',
    category: 'damage',
    description: 'The lid seems to be loose and making noise.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
    status: 'resolved',
  }
];
