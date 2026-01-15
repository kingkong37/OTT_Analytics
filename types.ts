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

export enum AnalysisPhase {
  EXECUTIVE = 'executive',
  MARKET = 'market',
  CONTENT = 'content',
  BEHAVIOR = 'behavior',
  CHURN = 'churn',
  STRATEGY = 'strategy',
  COMPETITOR = 'competitor',
  PYTHON_EXPORT = 'python_export',
  DATA_SOURCES = 'data_sources'
}