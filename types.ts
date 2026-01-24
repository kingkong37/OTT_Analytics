
export interface ChartDataPoint {
  name: string;
  value: number;
  value2?: number;
  label?: string;
}

export interface RadarDataPoint {
  subject: string;
  A: number; // Netflix
  B: number; // Competitor
  fullMark: number;
}

export interface ScatterDataPoint {
  id: string;
  recency: number;   // Days since last active
  frequency: number; // Avg visits per week
  monetary: number;  // CLV/LTV
  segment: 'Champions' | 'Potential Loyalist' | 'At Risk' | 'Hibernating';
}

export interface FunnelDataPoint {
  stage: string;
  users: number;
  conversion: number; // Percentage from previous step
  fill: string;
}

export interface ContentItem {
  id: string;
  title: string;
  genre: string;
  matchScore?: number;
  tags: string[];
  imageUrl?: string;
  reason?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  history: string[]; // List of ContentItem IDs
  preferredGenres: string[];
}

export enum AnalysisPhase {
  EXECUTIVE = 'executive',
  MARKET = 'market',
  CONTENT = 'content',
  BEHAVIOR = 'behavior',
  CHURN = 'churn',
  STRATEGY = 'strategy',
  COMPETITOR = 'competitor',
  RECOMMENDATION = 'recommendation',
  PYTHON_EXPORT = 'python_export',
  DATA_SOURCES = 'data_sources'
}
