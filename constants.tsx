import { AppProject, ChartDataPoint, DropoutData } from "./types";

export const DROPOUT_POINTS: DropoutData[] = [
  { page: "Landing Page", dropouts: 45000, percentage: 65 },
  { page: "Signup Screen", dropouts: 12000, percentage: 17 },
  { page: "Login Screen", dropouts: 5000, percentage: 7 },
  { page: "Dashboard", dropouts: 4000, percentage: 6 }
];

export const INITIAL_PROJECTS: AppProject[] = [
  {
    id: "kith-main",
    trackingId: "kith_live_8821",
    name: "Kith Contact Manager",
    url: "https://contact-manager-app-kith.vercel.app/",
    status: "active",
    lastUpdated: new Date().toISOString(),
    recentEvents: [
      {
        id: "1",
        type: "pageview",
        page: "/dashboard",
        timestamp: new Date().toISOString()
      },
      {
        id: "2",
        type: "auth",
        page: "/login",
        timestamp: new Date().toISOString(),
        metadata: { status: "success" }
      }
    ],
    analytics: {
      dailyActiveUsers: 1420,
      monthlyActiveUsers: 12500,
      yearlyActiveUsers: 84000,
      totalVisitors: 156000,
      authenticatedUsers: 8200,
      avgSessionDuration: "4m 12s",
      bounceRate: "28.8%",
      dropoutPoints: DROPOUT_POINTS
    }
  },
  {
    id: "portfolio-v3",
    trackingId: "port_9920_abc",
    name: "Personal Portfolio",
    url: "https://myportfolio.dev",
    status: "active",
    lastUpdated: new Date().toISOString(),
    recentEvents: [],
    analytics: {
      dailyActiveUsers: 85,
      monthlyActiveUsers: 1200,
      yearlyActiveUsers: 15000,
      totalVisitors: 25000,
      authenticatedUsers: 0,
      avgSessionDuration: "1m 45s",
      bounceRate: "42.1%",
      dropoutPoints: [
        { page: "Hero Section", dropouts: 8000, percentage: 70 },
        { page: "Projects", dropouts: 2000, percentage: 20 }
      ]
    }
  }
];

export const MOCK_CHART_HISTORY: ChartDataPoint[] = [
  { name: "00:00", value: 120 },
  { name: "04:00", value: 80 },
  { name: "08:00", value: 450 },
  { name: "12:00", value: 900 },
  { name: "16:00", value: 1200 },
  { name: "20:00", value: 700 },
  { name: "23:59", value: 300 }
];
