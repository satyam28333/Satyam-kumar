export type BinStatus = 'active' | 'offline' | 'needs_collection' | 'maintenance';

export interface Bin {
  id: string;
  name: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  fillLevel: number; // 0 to 100
  openingStatus: 'open' | 'closed';
  weight: number; // in kg
  dryWasteCount: number;
  wetWasteCount: number;
  lastUpdated: string;
  status: BinStatus;
  batteryLevel: number;
}

export interface WasteRecord {
  timestamp: string;
  dry: number;
  wet: number;
}

export interface Alert {
  id: string;
  binId: string;
  binName: string;
  type: 'full' | 'weight_exceeded' | 'battery_low' | 'offline' | 'tampering';
  severity: 'low' | 'medium' | 'high';
  timestamp: string;
  resolved: boolean;
}

export interface Feedback {
  id: string;
  binId: string;
  binName: string;
  category: 'overflow' | 'damage' | 'cleaning' | 'other';
  description: string;
  timestamp: string;
  status: 'pending' | 'resolved' | 'ignored';
}

export interface NotificationConfig {
  email: string;
  sms: string;
  fillThreshold: number;
}
