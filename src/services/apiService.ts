import axios from 'axios';
import { museumsSample, artifactsSample, usersSample, exhibitionsSample } from './sampleData';
import { Museum, Artifact, User, Statistics } from '@/types';

const api = axios.create({
  baseURL: 'https://api.lunaseum.com/v1',
  headers: { 'Content-Type': 'application/json' },
});

// Simulate network latency
const mockApiCall = <T>(data: T): Promise<{ data: T }> =>
  new Promise(resolve => setTimeout(() => resolve({ data }), 500));

// Super Admin APIs
export const getMuseums = () => mockApiCall<Museum[]>(museumsSample);

export const getAdminAccounts = () =>
  mockApiCall<User[]>(usersSample.filter(u => u.role !== 'SuperAdmin'));

export const createMuseum = (museum: Partial<Museum>) =>
  mockApiCall<Museum>({ ...museum, id: `m${Date.now()}`, createdAt: new Date().toISOString() } as Museum);

export const updateMuseum = (id: string, updates: Partial<Museum>) => {
  const museum = museumsSample.find(m => m.id === id);
  return mockApiCall<Museum>({ ...museum, ...updates } as Museum);
};

export const deleteMuseum = (id: string) => mockApiCall<{ success: boolean }>({ success: true });

// Museum Admin APIs
export const getMuseumDetails = (id: string) =>
  mockApiCall<Museum | undefined>(museumsSample.find(m => m.id === id));

export const getRecentActivities = (museumId: string) => {
  const artifacts = artifactsSample
    .filter(a => a.museumId === museumId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);
  
  const activeExhibitions = exhibitionsSample
    .filter(e => e.museumId === museumId && e.status === 'active')
    .slice(0, 5);
  
  return mockApiCall({ recentArtifacts: artifacts, activeExhibitions });
};

export const getArtifactsByMuseum = (museumId: string) =>
  mockApiCall<Artifact[]>(artifactsSample.filter(a => a.museumId === museumId));

export const createArtifact = (artifact: Partial<Artifact>) =>
  mockApiCall<Artifact>({
    ...artifact,
    id: `a${Date.now()}`,
    viewCount: 0,
    status: 'storage',
    createdAt: new Date().toISOString(),
  } as Artifact);

export const updateArtifact = (id: string, updates: Partial<Artifact>) => {
  const artifact = artifactsSample.find(a => a.id === id);
  return mockApiCall<Artifact>({ ...artifact, ...updates } as Artifact);
};

export const deleteArtifact = (id: string) => mockApiCall<{ success: boolean }>({ success: true });

// Statistics API
export const getStatistics = () =>
  mockApiCall<Statistics>({
    totalMuseums: museumsSample.length,
    totalArtifacts: artifactsSample.length,
    totalVisitors: 12453,
    monthlyVisits: 3421,
    topArtifacts: artifactsSample
      .sort((a, b) => b.viewCount - a.viewCount)
      .slice(0, 10)
      .map(a => ({ artifactId: a.id, name: a.name, views: a.viewCount })),
    visitorAnalytics: [
      { date: '2025-10-01', visitors: 145 },
      { date: '2025-10-02', visitors: 198 },
      { date: '2025-10-03', visitors: 167 },
      { date: '2025-10-04', visitors: 221 },
      { date: '2025-10-05', visitors: 189 },
      { date: '2025-10-06', visitors: 256 },
      { date: '2025-10-07', visitors: 234 },
      { date: '2025-10-08', visitors: 178 },
      { date: '2025-10-09', visitors: 195 },
      { date: '2025-10-10', visitors: 213 },
      { date: '2025-10-11', visitors: 247 },
      { date: '2025-10-12', visitors: 289 },
      { date: '2025-10-13', visitors: 302 },
      { date: '2025-10-14', visitors: 265 },
      { date: '2025-10-15', visitors: 198 },
    ],
  });

// Visitor APIs
export const getArtifactByQR = (qrCode: string) => {
  const artifactId = qrCode.split('-')[1];
  return mockApiCall<Artifact | undefined>(artifactsSample.find(a => a.id === artifactId));
};

export const chatWithAI = (message: string, conversationHistory: any[]) => {
  // Simple mock AI responses
  const responses = [
    "This artifact dates back to the Dong Son culture, known for their advanced bronze casting techniques.",
    "The Nguyen Dynasty ruled Vietnam from 1802 to 1945. This piece represents the imperial craftsmanship of that era.",
    "The intricate patterns on this artifact symbolize prosperity and longevity in traditional Vietnamese culture.",
    "This is one of our most viewed artifacts! Visitors are fascinated by its historical significance and artistic beauty.",
    "The preservation techniques used for this artifact follow international museum standards to ensure its longevity.",
  ];
  
  const randomResponse = responses[Math.floor(Math.random() * responses.length)];
  return mockApiCall<string>(randomResponse);
};

export default api;
