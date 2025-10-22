export interface Museum {
  id: string;
  name: string;
  address: string;
  adminId: string;
  status: 'active' | 'inactive';
  areas: Area[];
  artifactCount: number;
  exhibitionCount: number;
  description?: string;
  createdAt: string;
}

export interface Area {
  id: string;
  museumId: string;
  name: string;
  description?: string;
  displayPositions: DisplayPosition[];
}

export interface DisplayPosition {
  id: string;
  areaId: string;
  position: number;
  artifactId?: string;
  isEmpty: boolean;
}

export interface Artifact {
  id: string;
  museumId: string;
  name: string;
  description: string;
  imageUrl: string;
  era: string;
  qrCodeUrl: string;
  areaId?: string;
  displayPositionId?: string;
  status: 'displayed' | 'storage' | 'maintenance';
  viewCount: number;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'SuperAdmin' | 'Admin' | 'Staff' | 'Visitor';
  museumId?: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface Exhibition {
  id: string;
  museumId: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'upcoming' | 'completed';
  artifactIds: string[];
  createdAt: string;
}

export interface VisitorInteraction {
  id: string;
  visitorId: string;
  artifactId: string;
  artifactName: string;
  interactionType: 'qr_scan' | 'view' | 'feedback';
  feedback?: string;
  rating?: number;
  timestamp: string;
}

export interface Statistics {
  totalMuseums: number;
  totalArtifacts: number;
  totalVisitors: number;
  monthlyVisits: number;
  topArtifacts: {
    artifactId: string;
    name: string;
    views: number;
  }[];
  visitorAnalytics: {
    date: string;
    visitors: number;
  }[];
}
