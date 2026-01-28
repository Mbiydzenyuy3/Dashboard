import express from "express";
import cors from "cors";
import { v4 as uuidv4 } from "uuid";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// In-memory storage (use a database in production)
interface TrackingEvent {
  id: string;
  trackingId: string;
  type:
    | "pageview"
    | "click"
    | "auth"
    | "error"
    | "session_start"
    | "session_end"
    | "form_submit";
  page: string;
  url: string;
  timestamp: Date;
  sessionId: string;
  userId?: string;
  metadata: Record<string, any>;
  userAgent?: string;
  referrer?: string;
}

interface AppProject {
  id: string;
  trackingId: string;
  name: string;
  url: string;
  createdAt: Date;
}

interface Session {
  id: string;
  trackingId: string;
  userId?: string;
  startTime: Date;
  endTime?: Date;
  pages: string[];
  events: string[];
  isAuthenticated: boolean;
}

const projects: Map<string, AppProject> = new Map();
const events: TrackingEvent[] = [];
const sessions: Map<string, Session> = new Map();

// Initialize with demo project
projects.set("demo-app", {
  id: "demo-app",
  trackingId: "kith_demo_001",
  name: "Demo Application",
  url: "https://demo-app.example.com",
  createdAt: new Date()
});

// ====================
// SDK API ENDPOINTS
// ====================

// Initialize tracking for an app
app.post("/api/v1/track/init", (req, res) => {
  const { trackingId, name, url } = req.body;

  if (!trackingId) {
    return res.status(400).json({ error: "trackingId is required" });
  }

  const existingProject = Array.from(projects.values()).find(
    (p) => p.trackingId === trackingId
  );

  if (!existingProject) {
    const newProject: AppProject = {
      id: uuidv4(),
      trackingId,
      name: name || "New App",
      url: url || "",
      createdAt: new Date()
    };
    projects.set(newProject.id, newProject);
    return res.json({ success: true, project: newProject });
  }

  res.json({ success: true, project: existingProject });
});

// Track an event
app.post("/api/v1/track/event", (req, res) => {
  const {
    trackingId,
    type,
    page,
    url,
    sessionId,
    userId,
    metadata = {},
    userAgent,
    referrer
  } = req.body;

  if (!trackingId || !type || !sessionId) {
    return res
      .status(400)
      .json({ error: "trackingId, type, and sessionId are required" });
  }

  const event: TrackingEvent = {
    id: uuidv4(),
    trackingId,
    type,
    page: page || "/",
    url: url || "",
    timestamp: new Date(),
    sessionId,
    userId,
    metadata,
    userAgent,
    referrer
  };

  events.push(event);

  // Update session
  const session = sessions.get(sessionId);
  if (session) {
    session.events.push(type);
    if (!session.pages.includes(page)) {
      session.pages.push(page);
    }
    if (type === "auth" || (metadata && metadata.authenticated)) {
      session.isAuthenticated = true;
      session.userId = userId;
    }
  }

  res.json({ success: true, eventId: event.id });
});

// Start a session
app.post("/api/v1/track/session/start", (req, res) => {
  const { trackingId, userId, userAgent, referrer } = req.body;

  const sessionId = uuidv4();
  const session: Session = {
    id: sessionId,
    trackingId,
    userId,
    startTime: new Date(),
    pages: [],
    events: [],
    isAuthenticated: false
  };

  sessions.set(sessionId, session);

  // Track session start event
  events.push({
    id: uuidv4(),
    trackingId,
    type: "session_start",
    page: "/",
    url: "",
    timestamp: new Date(),
    sessionId,
    userId,
    metadata: {},
    userAgent,
    referrer
  });

  res.json({ success: true, sessionId });
});

// End a session
app.post("/api/v1/track/session/end", (req, res) => {
  const { sessionId, duration, pagesViewed, eventsCount } = req.body;

  const session = sessions.get(sessionId);
  if (!session) {
    return res.status(404).json({ error: "Session not found" });
  }

  session.endTime = new Date();

  // Track session end event
  events.push({
    id: uuidv4(),
    trackingId: session.trackingId,
    type: "session_end",
    page: "/",
    url: "",
    timestamp: new Date(),
    sessionId,
    metadata: { duration, pagesViewed, eventsCount, sessionId: session.id }
  });

  res.json({ success: true });
});

// ====================
// ANALYTICS API ENDPOINTS
// ====================

// Get all projects
app.get("/api/v1/projects", (req, res) => {
  const projectList = Array.from(projects.values());
  res.json(projectList);
});

// Get project by tracking ID
app.get("/api/v1/projects/:trackingId", (req, res) => {
  const project = Array.from(projects.values()).find(
    (p) => p.trackingId === req.params.trackingId
  );

  if (!project) {
    return res.status(404).json({ error: "Project not found" });
  }

  res.json(project);
});

// Get real-time events for a project
app.get("/api/v1/analytics/:trackingId/events", (req, res) => {
  const { trackingId } = req.params;
  const { limit = 50, type } = req.query;

  let projectEvents = events.filter((e) => e.trackingId === trackingId);

  if (type) {
    projectEvents = projectEvents.filter((e) => e.type === type);
  }

  projectEvents.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

  res.json(projectEvents.slice(0, Number(limit)));
});

// Get analytics summary for a project
app.get("/api/v1/analytics/:trackingId/summary", (req, res) => {
  const { trackingId } = req.params;
  const { range = "24h" } = req.query;

  const now = new Date();
  let startTime: Date;

  switch (range) {
    case "1h":
      startTime = new Date(now.getTime() - 60 * 60 * 1000);
      break;
    case "24h":
      startTime = new Date(now.getTime() - 24 * 60 * 60 * 1000);
      break;
    case "7d":
      startTime = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      break;
    case "30d":
      startTime = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      break;
    default:
      startTime = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  }

  const projectEvents = events.filter(
    (e) => e.trackingId === trackingId && new Date(e.timestamp) >= startTime
  );

  const projectSessions = Array.from(sessions.values()).filter(
    (s) => s.trackingId === trackingId && s.startTime >= startTime
  );

  // Calculate metrics
  const uniqueSessions = new Set(projectEvents.map((e) => e.sessionId)).size;
  const uniqueUsers = new Set(
    projectEvents.filter((e) => e.userId).map((e) => e.userId!)
  ).size;

  const pageViews = projectEvents.filter((e) => e.type === "pageview").length;
  const authEvents = projectEvents.filter((e) => e.type === "auth");
  const authenticatedUsers = new Set(
    authEvents.map((e) => e.userId).filter(Boolean)
  ).size;

  // Calculate session duration
  const endedSessions = projectSessions.filter((s) => s.endTime);
  const avgSessionDuration =
    endedSessions.length > 0
      ? endedSessions.reduce(
          (acc, s) => acc + (s.endTime!.getTime() - s.startTime.getTime()),
          0
        ) / endedSessions.length
      : 0;

  // Get page-specific metrics
  const pageMetrics: Record<
    string,
    { views: number; avgDuration: number; dropouts: number }
  > = {};
  projectEvents.forEach((e) => {
    if (!pageMetrics[e.page]) {
      pageMetrics[e.page] = { views: 0, avgDuration: 0, dropouts: 0 };
    }
    pageMetrics[e.page].views++;
  });

  // Calculate dropouts (sessions that didn't end)
  const activeSessions = projectSessions.filter((s) => !s.endTime);
  const dropoutRate =
    projectSessions.length > 0
      ? (activeSessions.length / projectSessions.length) * 100
      : 0;

  // Get hourly traffic for chart
  const hourlyTraffic: Record<string, number> = {};
  for (let i = 0; i < 24; i++) {
    hourlyTraffic[`${i.toString().padStart(2, "0")}:00`] = 0;
  }
  projectEvents.forEach((e) => {
    const hour = new Date(e.timestamp).getHours();
    const key = `${hour.toString().padStart(2, "0")}:00`;
    hourlyTraffic[key]++;
  });

  // Get top pages
  const topPages = Object.entries(pageMetrics)
    .map(([page, metrics]) => ({ page, ...metrics }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 10);

  // Get event breakdown
  const eventBreakdown: Record<string, number> = {};
  projectEvents.forEach((e) => {
    eventBreakdown[e.type] = (eventBreakdown[e.type] || 0) + 1;
  });

  // Get dropout points (pages where users exit)
  const exitPages: Record<string, number> = {};
  projectEvents
    .filter((e) => e.type === "session_end" || (e.metadata && e.metadata.exit))
    .forEach((e) => {
      exitPages[e.page] = (exitPages[e.page] || 0) + 1;
    });

  const dropoutPoints = Object.entries(exitPages)
    .map(([page, dropouts]) => ({
      page,
      dropouts,
      percentage: Math.round((dropouts / pageViews) * 100)
    }))
    .sort((a, b) => b.dropouts - a.dropouts);

  res.json({
    trackingId,
    period: range,
    metrics: {
      totalVisitors: uniqueSessions,
      dailyActiveUsers: uniqueSessions,
      monthlyActiveUsers: uniqueSessions,
      yearlyActiveUsers: uniqueSessions,
      authenticatedUsers,
      totalPageViews: pageViews,
      avgSessionDuration: formatDuration(avgSessionDuration),
      bounceRate: `${dropoutRate.toFixed(1)}%`,
      uniqueUsers,
      totalSessions: projectSessions.length
    },
    trafficHistory: Object.entries(hourlyTraffic).map(([name, value]) => ({
      name,
      value
    })),
    topPages,
    eventBreakdown,
    dropoutPoints,
    recentEvents: projectEvents
      .sort(
        (a, b) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      )
      .slice(0, 20)
      .map((e) => ({
        id: e.id,
        type: e.type,
        page: e.page,
        timestamp: e.timestamp,
        sessionId: e.sessionId
      }))
  });
});

// Get user retention data
app.get("/api/v1/analytics/:trackingId/retention", (req, res) => {
  const { trackingId } = req.params;

  const projectSessions = Array.from(sessions.values()).filter(
    (s) => s.trackingId === trackingId
  );

  const returningUsers = new Set<string>();
  const newUsers = new Set<string>();

  projectSessions.forEach((s) => {
    if (s.userId) {
      if (returningUsers.has(s.userId)) {
        returningUsers.add(s.userId);
      } else {
        newUsers.add(s.userId);
      }
    }
  });

  res.json({
    newUsers: newUsers.size,
    returningUsers: returningUsers.size,
    retentionRate:
      projectSessions.length > 0
        ? ((returningUsers.size / projectSessions.length) * 100).toFixed(1)
        : "0"
  });
});

// Get performance metrics
app.get("/api/v1/analytics/:trackingId/performance", (req, res) => {
  const { trackingId } = req.params;

  const performanceEvents = events.filter(
    (e) => e.trackingId === trackingId && e.type === "pageview"
  );

  const coreWebVitals: {
    lcp: number[];
    fid: number[];
    cls: number[];
  } = { lcp: [], fid: [], cls: [] };

  performanceEvents.forEach((e) => {
    if (e.metadata && e.metadata.webVitals) {
      if (e.metadata.webVitals.lcp)
        coreWebVitals.lcp.push(e.metadata.webVitals.lcp);
      if (e.metadata.webVitals.fid)
        coreWebVitals.fid.push(e.metadata.webVitals.fid);
      if (e.metadata.webVitals.cls)
        coreWebVitals.cls.push(e.metadata.webVitals.cls);
    }
  });

  const avg = (arr: number[]) =>
    arr.length > 0 ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;

  res.json({
    coreWebVitals: {
      lcp: { avg: avg(coreWebVitals.lcp), samples: coreWebVitals.lcp.length },
      fid: { avg: avg(coreWebVitals.fid), samples: coreWebVitals.fid.length },
      cls: { avg: avg(coreWebVitals.cls), samples: coreWebVitals.cls.length }
    },
    performanceScore: calculatePerformanceScore(coreWebVitals)
  });
});

// Get conversion funnel
app.get("/api/v1/analytics/:trackingId/funnel", (req, res) => {
  const { trackingId } = req.params;

  const projectEvents = events.filter((e) => e.trackingId === trackingId);

  // Define funnel steps (customize per app)
  const funnelSteps = [
    "/landing",
    "/signup",
    "/onboarding",
    "/dashboard",
    "/completed"
  ];

  const funnelData = funnelSteps.map((step, index) => {
    const stepEvents = projectEvents.filter((e) => e.page === step);
    const previousStepEvents =
      index > 0
        ? projectEvents.filter((e) => e.page === funnelSteps[index - 1])
        : projectEvents;

    return {
      step,
      users: new Set(stepEvents.map((e) => e.sessionId)).size,
      conversionRate:
        previousStepEvents.length > 0
          ? (
              (new Set(stepEvents.map((e) => e.sessionId)).size /
                new Set(previousStepEvents.map((e) => e.sessionId)).size) *
              100
            ).toFixed(1)
          : "0"
    };
  });

  res.json(funnelData);
});

// Helper functions
function formatDuration(ms: number): string {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);

  if (hours > 0) {
    return `${hours}h ${minutes % 60}m`;
  } else if (minutes > 0) {
    return `${minutes}m ${seconds % 60}s`;
  }
  return `${seconds}s`;
}

function calculatePerformanceScore(vitals: {
  lcp: number[];
  fid: number[];
  cls: number[];
}): number {
  let score = 100;

  const avgLcp =
    vitals.lcp.length > 0
      ? vitals.lcp.reduce((a, b) => a + b, 0) / vitals.lcp.length
      : 0;
  const avgFid =
    vitals.fid.length > 0
      ? vitals.fid.reduce((a, b) => a + b, 0) / vitals.fid.length
      : 0;
  const avgCls =
    vitals.cls.length > 0
      ? vitals.cls.reduce((a, b) => a + b, 0) / vitals.cls.length
      : 0;

  // LCP penalties (good: <2500ms)
  if (avgLcp > 4000) score -= 20;
  else if (avgLcp > 2500) score -= 10;

  // FID penalties (good: <100ms)
  if (avgFid > 300) score -= 20;
  else if (avgFid > 100) score -= 10;

  // CLS penalties (good: <0.1)
  if (avgCls > 0.25) score -= 20;
  else if (avgCls > 0.1) score -= 10;

  return Math.max(0, score);
}

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 Kith Analytics Server running on port ${PORT}`);
  console.log(`   Health check: http://localhost:${PORT}/health`);
  console.log(`   API Base: http://localhost:${PORT}/api/v1`);
});
