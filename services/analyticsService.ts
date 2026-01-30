/**
 * Analytics Service - Fetches real analytics data from the backend
 * Falls back to mock data if the backend is unavailable
 */

import {
  AppProject,
  AnalyticsData,
  TrackingEvent,
  ChartDataPoint,
  DropoutData
} from "../types";
import { DROPOUT_POINTS } from "../constants";

// Use environment variable or default to localhost
const API_BASE_URL =
  typeof process !== "undefined" && process.env?.VITE_API_URL
    ? process.env.VITE_API_URL
    : "http://localhost:3003/api/v1";

interface AnalyticsSummary {
  metrics: {
    totalVisitors: number;
    dailyActiveUsers: number;
    monthlyActiveUsers: number;
    yearlyActiveUsers: number;
    authenticatedUsers: number;
    totalPageViews: number;
    avgSessionDuration: string;
    bounceRate: string;
    uniqueUsers: number;
    totalSessions: number;
  };
  trafficHistory: ChartDataPoint[];
  topPages: Array<{
    page: string;
    views: number;
    avgDuration: number;
    dropouts: number;
  }>;
  eventBreakdown: Record<string, number>;
  dropoutPoints: DropoutData[];
  recentEvents: TrackingEvent[];
}

// Keep track of which projects have real data
const realDataCache: Map<
  string,
  { data: AnalyticsSummary; timestamp: number }
> = new Map();
const CACHE_DURATION = 30000; // 30 seconds

/**
 * Fetch analytics summary for a project from the backend
 */
export async function fetchAnalyticsSummary(
  trackingId: string
): Promise<AnalyticsSummary | null> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/analytics/${trackingId}/summary?range=24h`
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();

    // Transform backend data to frontend format
    const summary: AnalyticsSummary = {
      metrics: {
        totalVisitors: data.metrics.totalVisitors,
        dailyActiveUsers: data.metrics.dailyActiveUsers,
        monthlyActiveUsers: data.metrics.monthlyActiveUsers,
        yearlyActiveUsers: data.metrics.yearlyActiveUsers,
        authenticatedUsers: data.metrics.authenticatedUsers,
        totalPageViews: data.metrics.totalPageViews,
        avgSessionDuration: data.metrics.avgSessionDuration,
        bounceRate: data.metrics.bounceRate,
        uniqueUsers: data.metrics.uniqueUsers,
        totalSessions: data.metrics.totalSessions
      },
      trafficHistory: data.trafficHistory || [],
      topPages: data.topPages || [],
      eventBreakdown: data.eventBreakdown || {},
      dropoutPoints:
        data.dropoutPoints && data.dropoutPoints.length > 0
          ? data.dropoutPoints
          : getMockDropoutPoints(),
      recentEvents: data.recentEvents || []
    };

    // Cache the data
    realDataCache.set(trackingId, { data: summary, timestamp: Date.now() });

    return summary;
  } catch (error) {
    console.warn(
      "[Analytics] Failed to fetch real data, using mock data:",
      error
    );
    return null;
  }
}

/**
 * Get analytics data (real or mock) for a project
 */
export async function getAnalyticsForProject(project: AppProject): Promise<{
  analytics: AnalyticsData;
  recentEvents: TrackingEvent[];
  chartData: ChartDataPoint[];
}> {
  // Check if we have cached real data
  const cached = realDataCache.get(project.trackingId);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return {
      analytics: convertToAnalyticsData(cached.data),
      recentEvents: cached.data.recentEvents,
      chartData: cached.data.trafficHistory
    };
  }

  // Try to fetch real data
  const realData = await fetchAnalyticsSummary(project.trackingId);

  if (realData) {
    return {
      analytics: convertToAnalyticsData(realData),
      recentEvents: realData.recentEvents,
      chartData: realData.trafficHistory
    };
  }

  // If no real data, return empty/default state
  return {
    analytics: project.analytics || {
      dailyActiveUsers: 0,
      monthlyActiveUsers: 0,
      yearlyActiveUsers: 0,
      totalVisitors: 0,
      authenticatedUsers: 0,
      avgSessionDuration: "0s",
      bounceRate: "0%",
      dropoutPoints: []
    },
    recentEvents: [],
    chartData: []
  };
}

/**
 * Convert backend summary to frontend AnalyticsData format
 */
function convertToAnalyticsData(data: AnalyticsSummary): AnalyticsData {
  return {
    dailyActiveUsers: data.metrics.dailyActiveUsers,
    monthlyActiveUsers: data.metrics.monthlyActiveUsers,
    yearlyActiveUsers: data.metrics.yearlyActiveUsers,
    totalVisitors: data.metrics.totalVisitors,
    authenticatedUsers: data.metrics.authenticatedUsers,
    avgSessionDuration: data.metrics.avgSessionDuration,
    bounceRate: data.metrics.bounceRate,
    dropoutPoints:
      data.dropoutPoints.length > 0
        ? data.dropoutPoints
        : getMockDropoutPoints()
  };
}

/**
 * Get mock dropout points for fallback
 */
function getMockDropoutPoints(): DropoutData[] {
  return DROPOUT_POINTS;
}

/**
 * Fetch all projects from the backend
 */
export async function fetchProjects(): Promise<AppProject[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/projects`);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const projects = await response.json();

    // Enrich with default analytics
    return projects.map((p: any) => ({
      ...p,
      status: p.status || "active",
      lastUpdated: p.lastUpdated || new Date().toISOString(),
      recentEvents: [],
      analytics: {
        dailyActiveUsers: 0,
        monthlyActiveUsers: 0,
        yearlyActiveUsers: 0,
        totalVisitors: 0,
        authenticatedUsers: 0,
        avgSessionDuration: "0s",
        bounceRate: "0%",
        dropoutPoints: DROPOUT_POINTS
      }
    }));
  } catch (error) {
    console.warn(
      "[Analytics] Failed to fetch projects, backend unavailable:",
      error
    );
    return [];
  }
}

/**
 * Fetch real-time events stream
 */
export async function fetchRealtimeEvents(
  trackingId: string,
  limit: number = 50
): Promise<TrackingEvent[]> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/analytics/${trackingId}/events?limit=${limit}`
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.warn("[Analytics] Failed to fetch real-time events:", error);
    return [];
  }
}

/**
 * Fetch performance metrics
 */
export async function fetchPerformanceMetrics(trackingId: string) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/analytics/${trackingId}/performance`
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.warn("[Analytics] Failed to fetch performance metrics:", error);
    return null;
  }
}

/**
 * Fetch retention data
 */
export async function fetchRetentionData(trackingId: string) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/analytics/${trackingId}/retention`
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.warn("[Analytics] Failed to fetch retention data:", error);
    return null;
  }
}

/**
 * Check if backend is available
 */
export async function checkBackendHealth(): Promise<boolean> {
  try {
    const response = await fetch(
      `${API_BASE_URL.replace("/api/v1", "")}/health`
    );
    return response.ok;
  } catch {
    return false;
  }
}

/**
 * Clear the analytics cache
 */
export function clearCache(): void {
  realDataCache.clear();
}

/**
 * Force refresh analytics for a project
 */
export async function refreshAnalytics(
  trackingId: string
): Promise<AnalyticsSummary | null> {
  realDataCache.delete(trackingId);
  return fetchAnalyticsSummary(trackingId);
}
