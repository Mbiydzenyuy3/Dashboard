
export interface AppProject {
  id: string;
  trackingId: string;
  name: string;
  url: string;
  status: 'active' | 'configuring' | 'offline';
  lastUpdated: string;
  analytics: AnalyticsData;
  recentEvents: TrackingEvent[];
}

export interface TrackingEvent {
  id: string;
  type: 'pageview' | 'click' | 'auth' | 'error' | 'session_start';
  page: string;
  timestamp: string;
  metadata?: any;
}

export interface AnalyticsData {
  dailyActiveUsers: number;
  monthlyActiveUsers: number;
  yearlyActiveUsers: number;
  totalVisitors: number;
  authenticatedUsers: number;
  avgSessionDuration: string;
  bounceRate: string;
  dropoutPoints: DropoutData[];
}

export interface ChartDataPoint {
  name: string;
  value: number;
  secondary?: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export interface DropoutData {
  page: string;
  dropouts: number;
  percentage: number;
}
