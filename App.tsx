import React, { useState, useEffect, useCallback } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from "react-router-dom";
import { Link } from "react-router-dom";
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";
import {
  Users,
  UserCheck,
  Eye,
  TrendingUp,
  Menu,
  Activity,
  Plus,
  Globe,
  ChevronRight,
  RefreshCcw,
  CheckCircle2,
  Clock,
  Zap,
  ShieldCheck,
  MousePointer2,
  AlertTriangle,
  Terminal,
  Sun,
  Moon,
  Monitor,
  Laptop,
  Layout,
  LogOut
} from "lucide-react";
import { MOCK_CHART_HISTORY } from "./constants";
import { AppProject, TrackingEvent } from "./types";
import StatsCard from "./components/StatsCard";
import FloatingChat from "./components/FloatingChat";
import TrackingWizard from "./components/TrackingWizard";
import LandingPage from "./components/LandingPage";
import AuthModal from "./components/AuthModule";
import { AuthProvider, useAuth } from "./components/contexts/AuthContext";
import {
  getAnalyticsForProject,
  refreshAnalytics,
  fetchProjects
} from "./services/analyticsService";

const COLORS = ["#6366f1", "#8b5cf6", "#ec4899", "#f43f5e", "#f97316"];

type Theme = "light" | "dark" | "system";

// Protected Route Component
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className='min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950'>
        <div className='w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin'></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to='/' replace />;
  }

  return <>{children}</>;
};

// Dashboard Component
const Dashboard: React.FC = () => {
  const { logout, user } = useAuth();
  const [projects, setProjects] = useState<AppProject[]>([]);
  const [activeProjectId, setActiveProjectId] = useState<string>("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newAppUrl, setNewAppUrl] = useState("");
  const [isSyncingAll, setIsSyncingAll] = useState(false);
  const [lastGlobalSync, setLastGlobalSync] = useState<Date>(new Date());
  const [showSyncSuccess, setShowSyncSuccess] = useState(false);
  const [view, setView] = useState<"dashboard" | "setup">("dashboard");
  const [chartData, setChartData] =
    useState<{ name: string; value: number }[]>(MOCK_CHART_HISTORY);
  const [backendAvailable, setBackendAvailable] = useState<boolean>(false);
  const [isLoadingAnalytics, setIsLoadingAnalytics] = useState<boolean>(true);

  const [theme, setTheme] = useState<Theme>(
    () => (localStorage.getItem("kith-theme") as Theme) || "light"
  );

  const activeProject =
    projects.find((p) => p.id === activeProjectId) ||
    (projects.length > 0 ? projects[0] : null);

  // Refined Theme Logic
  useEffect(() => {
    const root = window.document.documentElement;

    const applyTheme = (t: Theme) => {
      let actualTheme = t;
      if (t === "system") {
        actualTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
      }

      if (actualTheme === "dark") {
        root.classList.add("dark");
      } else {
        root.classList.remove("dark");
      }

      localStorage.setItem("kith-theme", t);
    };

    applyTheme(theme);

    if (theme === "system") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      const handleChange = () => applyTheme("system");
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }
  }, [theme]);

  // Fetch projects from backend on mount
  useEffect(() => {
    const loadProjects = async () => {
      try {
        const fetchedProjects = await fetchProjects();
        if (fetchedProjects.length > 0) {
          setProjects(fetchedProjects);
          setActiveProjectId(fetchedProjects[0].id);
        }
      } catch (error) {
        console.warn("Failed to fetch projects:", error);
      }
    };
    loadProjects();
  }, []);

  // Fetch real analytics data for the active project
  const fetchRealAnalytics = useCallback(async () => {
    if (!activeProject) return;

    setIsLoadingAnalytics(true);
    try {
      const result = await getAnalyticsForProject(activeProject);

      // Update project with real analytics data
      setProjects((prev) =>
        prev.map((p) => {
          if (p.id === activeProject.id) {
            return {
              ...p,
              analytics: result.analytics,
              recentEvents: result.recentEvents
            };
          }
          return p;
        })
      );

      // Update chart data if real data is available
      if (result.chartData && result.chartData.length > 0) {
        setChartData(result.chartData);
        setBackendAvailable(true);
      }
    } catch (error) {
      console.warn("Failed to fetch analytics:", error);
    } finally {
      setIsLoadingAnalytics(false);
    }
  }, [activeProject]);

  // Fetch analytics on project change
  useEffect(() => {
    fetchRealAnalytics();
  }, [fetchRealAnalytics]);

  // REAL-TIME ANALYTICS ENGINE
  useEffect(() => {
    const simulationInterval = setInterval(() => {
      if (backendAvailable) {
        return;
      }

      const eventTypes: TrackingEvent["type"][] = [
        "pageview",
        "click",
        "auth",
        "session_start"
      ];
      const pages = [
        "/dashboard",
        "/login",
        "/signup",
        "/settings",
        "/profile",
        "/contacts/new"
      ];

      const targetProjectIndex = Math.floor(Math.random() * projects.length);
      const targetProject = projects[targetProjectIndex];

      const newEvent: TrackingEvent = {
        id: Math.random().toString(36).substr(2, 9),
        type: eventTypes[Math.floor(Math.random() * eventTypes.length)],
        page: pages[Math.floor(Math.random() * pages.length)],
        timestamp: new Date().toLocaleTimeString([], { hour12: false }),
        metadata: {
          browser: Math.random() > 0.5 ? "Chrome" : "Safari",
          duration: Math.floor(Math.random() * 300)
        }
      };

      setProjects((prev) =>
        prev.map((p, idx) => {
          if (idx === targetProjectIndex) {
            const updatedEvents = [newEvent, ...p.recentEvents].slice(0, 15);
            const visitorIncr = newEvent.type === "session_start" ? 1 : 0;
            const authIncr =
              newEvent.type === "auth" && Math.random() > 0.5 ? 1 : 0;

            return {
              ...p,
              recentEvents: updatedEvents,
              analytics: {
                ...p.analytics,
                totalVisitors: p.analytics.totalVisitors + visitorIncr,
                authenticatedUsers: p.analytics.authenticatedUsers + authIncr,
                dailyActiveUsers:
                  p.analytics.dailyActiveUsers + (Math.random() > 0.9 ? 1 : 0)
              }
            };
          }
          return p;
        })
      );
    }, 2500);

    return () => clearInterval(simulationInterval);
  }, [projects.length, backendAvailable]);

  const handleSyncAll = () => {
    setIsSyncingAll(true);
    setShowSyncSuccess(false);
    fetchRealAnalytics();
    setTimeout(() => {
      setIsSyncingAll(false);
      setLastGlobalSync(new Date());
      setShowSyncSuccess(true);
      setTimeout(() => setShowSyncSuccess(false), 3000);
    }, 1500);
  };

  const handleManualRefresh = async () => {
    if (!activeProject) return;
    setIsSyncingAll(true);
    await refreshAnalytics(activeProject.trackingId);
    await fetchRealAnalytics();
    setIsSyncingAll(false);
    setLastGlobalSync(new Date());
    setShowSyncSuccess(true);
    setTimeout(() => setShowSyncSuccess(false), 3000);
  };

  const handleAddApp = () => {
    if (!newAppUrl) return;
    try {
      const urlString = newAppUrl.startsWith("http")
        ? newAppUrl
        : `https://${newAppUrl}`;
      const url = new URL(urlString);
      const name = url.hostname.split(".")[0];
      const newProject: AppProject = {
        id: Math.random().toString(36).substr(2, 9),
        trackingId: `kith_${Math.random().toString(36).substr(2, 5)}`,
        name: name.charAt(0).toUpperCase() + name.slice(1),
        url: url.toString(),
        status: "configuring",
        lastUpdated: new Date().toISOString(),
        recentEvents: [],
        analytics: {
          dailyActiveUsers: 0,
          monthlyActiveUsers: 0,
          yearlyActiveUsers: 0,
          totalVisitors: 0,
          authenticatedUsers: 0,
          avgSessionDuration: "0s",
          bounceRate: "0%",
          dropoutPoints: []
        }
      };
      setProjects([...projects, newProject]);
      setActiveProjectId(newProject.id);
      setView("setup");
      setNewAppUrl("");
      setShowAddModal(false);
    } catch (e) {
      alert("Please enter a valid URL (e.g. google.com)");
    }
  };

  const toggleTheme = () => {
    if (theme === "light") setTheme("dark");
    else if (theme === "dark") setTheme("system");
    else setTheme("light");
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 overflow-x-hidden font-['Inter']">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-all duration-300 z-50 
        ${isSidebarOpen ? "w-72" : "w-20"}`}
      >
        <div className='flex flex-col h-full'>
          <div className='p-6 flex items-center gap-3'>
            <div className='bg-indigo-600 p-2 rounded-xl text-white shadow-lg shadow-indigo-200 dark:shadow-none'>
              <Zap size={22} fill='white' />
            </div>
            {isSidebarOpen && (
              <Link to='/'>
                <h1 className='font-black text-xl tracking-tighter text-slate-900 dark:text-white uppercase'>
                  APPS<span className='text-indigo-600'>MONITOR</span>
                </h1>
              </Link>
            )}
          </div>

          <div className='px-4 py-4 flex-1 overflow-y-auto custom-scrollbar'>
            {isSidebarOpen && (
              <p className='text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-4 px-3'>
                Applications
              </p>
            )}
            <nav className='space-y-1'>
              {projects.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setActiveProjectId(p.id);
                    setView("dashboard");
                  }}
                  className={`w-full flex items-center gap-3 p-3 rounded-2xl transition-all group
                    ${
                      activeProjectId === p.id
                        ? "bg-indigo-600 text-white shadow-xl shadow-indigo-100 dark:shadow-none"
                        : "text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-slate-200"
                    }`}
                >
                  <div
                    className={`p-1.5 rounded-lg ${activeProjectId === p.id ? "bg-white/20" : "bg-slate-100 dark:bg-slate-800 group-hover:bg-slate-200 dark:group-hover:bg-slate-700"}`}
                  >
                    <Globe size={16} />
                  </div>
                  {isSidebarOpen && (
                    <div className='flex-1 text-left overflow-hidden'>
                      <p className='font-bold text-sm truncate'>{p.name}</p>
                      <p
                        className={`text-[10px] truncate ${activeProjectId === p.id ? "text-indigo-100" : "text-slate-400 dark:text-slate-500"}`}
                      >
                        {p.status === "active"
                          ? "● Monitoring"
                          : "○ Pending Setup"}
                      </p>
                    </div>
                  )}
                </button>
              ))}
              <button
                onClick={() => setShowAddModal(true)}
                className='w-full flex items-center gap-3 p-3 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/10 rounded-2xl transition-all border border-dashed border-indigo-200 dark:border-indigo-900/50 mt-4'
              >
                <Plus size={18} />
                {isSidebarOpen && (
                  <span className='font-bold text-sm'>Add New App</span>
                )}
              </button>
            </nav>
          </div>

          <div className='p-6 border-t border-slate-100 dark:border-slate-800 space-y-2'>
            <button
              onClick={() => setView("setup")}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${view === "setup" ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-lg" : "text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800"}`}
            >
              <ShieldCheck size={20} />
              {isSidebarOpen && (
                <span className='font-bold text-sm'>SDK Wizard</span>
              )}
            </button>

            <button
              onClick={logout}
              className='w-full flex items-center gap-3 p-3 rounded-xl transition-all text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/10'
            >
              <LogOut size={20} />
              {isSidebarOpen && (
                <span className='font-bold text-sm'>Sign Out</span>
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main
        className={`flex-1 transition-all duration-300 ${isSidebarOpen ? "ml-72" : "ml-20"}`}
      >
        <header className='sticky top-0 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl border-b border-slate-100 dark:border-slate-800 z-40 px-8 py-4 flex items-center justify-between transition-colors'>
          <div className='flex items-center gap-6'>
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className='p-2 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-xl text-slate-500 transition-colors'
            >
              <Menu size={20} />
            </button>
            <div className='h-8 w-px bg-slate-100 dark:bg-slate-800'></div>
            <div>
              <h2 className='text-xl font-black text-slate-900 dark:text-white tracking-tight'>
                {activeProject?.name || "No Projects"}
              </h2>
              <div className='flex items-center gap-3 mt-1'>
                <span className='flex items-center gap-1.5 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider'>
                  <Clock size={12} /> Updated:{" "}
                  {lastGlobalSync.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit"
                  })}
                </span>
                <span className='w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700'></span>
                <span className='text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider'>
                  PID: {activeProject?.trackingId || "N/A"}
                </span>
                {backendAvailable && (
                  <>
                    <span className='w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700'></span>
                    <span className='flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider'>
                      <div className='w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse'></div>
                      Live Data
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className='flex items-center gap-4'>
            <div className='hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-900 rounded-full'>
              <div className='w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold'>
                {user?.name?.charAt(0) || "U"}
              </div>
              <span className='text-xs font-bold text-slate-600 dark:text-slate-300 pr-2'>
                {user?.name || "User"}
              </span>
            </div>

            <button
              onClick={toggleTheme}
              className='flex items-center gap-3 px-3 py-2 bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 rounded-2xl hover:bg-slate-200 dark:hover:bg-slate-800 transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-700'
              title='Toggle Theme (Light / Dark / System)'
            >
              <div className='relative'>
                {theme === "light" && (
                  <Sun
                    size={18}
                    className='text-amber-500 animate-in zoom-in spin-in-45'
                  />
                )}
                {theme === "dark" && (
                  <Moon
                    size={18}
                    className='text-indigo-500 animate-in zoom-in spin-in-90'
                  />
                )}
                {theme === "system" && (
                  <Laptop
                    size={18}
                    className='text-slate-500 animate-in zoom-in'
                  />
                )}
              </div>
              <span className='text-[10px] font-black uppercase tracking-tighter hidden sm:inline'>
                {theme} Mode
              </span>
            </button>

            <button
              onClick={handleManualRefresh}
              disabled={isSyncingAll}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-black transition-all shadow-sm
                ${
                  isSyncingAll
                    ? "bg-slate-100 dark:bg-slate-800 text-slate-400"
                    : showSyncSuccess
                      ? "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800"
                      : "bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100"
                }`}
            >
              <RefreshCcw
                size={14}
                className={isSyncingAll ? "animate-spin" : ""}
              />
              {isSyncingAll
                ? "FETCHING..."
                : showSyncSuccess
                  ? "DATA RECEIVED"
                  : "FETCH LIVE DATA"}
            </button>
          </div>
        </header>

        <div className='p-8 space-y-8 animate-in fade-in duration-700'>
          {view === "setup" ? (
            <div className='max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4'>
              <div className='bg-indigo-600 dark:bg-indigo-700 p-10 rounded-[2.5rem] text-white shadow-2xl dark:shadow-none relative overflow-hidden'>
                <div className='relative z-10'>
                  <h1 className='text-4xl font-black tracking-tighter mb-4'>
                    Connect Your App
                  </h1>
                  <p className='text-indigo-100 max-w-lg font-medium'>
                    To start receiving real-time data for{" "}
                    <span className='underline decoration-indigo-400 decoration-2'>
                      {activeProject.name}
                    </span>
                    , install our lightweight monitoring script.
                  </p>
                </div>
                <Terminal
                  size={200}
                  className='absolute bottom-[-50px] right-[-50px] text-white/10'
                />
              </div>

              <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
                <div className='space-y-6'>
                  <div className='bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm transition-colors'>
                    <div className='w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-black text-xl mb-6'>
                      1
                    </div>
                    <h3 className='font-black text-xl mb-3 dark:text-white'>
                      Install SDK
                    </h3>
                    <p className='text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium'>
                      Paste our asynchronous tracking script into your app's
                      main HTML entry point or layout component.
                    </p>
                  </div>
                  <div className='bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm transition-colors'>
                    <div className='w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-black text-xl mb-6'>
                      2
                    </div>
                    <h3 className='font-black text-xl mb-3 dark:text-white'>
                      Track Custom Events
                    </h3>
                    <p className='text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium'>
                      Use{" "}
                      <code className='bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-indigo-600 dark:text-indigo-400'>
                        kith('track', 'event_name')
                      </code>{" "}
                      to monitor actions.
                    </p>
                  </div>
                </div>
                <TrackingWizard trackingId={activeProject.trackingId} />
              </div>
            </div>
          ) : activeProject ? (
            <div className='space-y-8'>
              {/* LIVE ANALYTICS HEADER */}
              <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
                <div className='lg:col-span-2 bg-slate-900 dark:bg-slate-900 rounded-[2.5rem] p-8 shadow-2xl dark:shadow-none border border-slate-800 relative overflow-hidden'>
                  <div className='relative z-10 flex items-center justify-between mb-8'>
                    <div>
                      <h3 className='text-white font-black text-2xl tracking-tight flex items-center gap-3'>
                        Live Event Stream
                        <span
                          className={`flex items-center gap-1.5 px-2.5 py-1 ${backendAvailable ? "bg-emerald-500/10 border-emerald-500/20" : "bg-amber-500/10 border-amber-500/20"} border rounded-full text-[10px] ${backendAvailable ? "text-emerald-400" : "text-amber-400"}`}
                        >
                          <div
                            className={`w-1.5 h-1.5 rounded-full ${backendAvailable ? "bg-emerald-500 animate-pulse" : "bg-amber-500 animate-pulse"}`}
                          ></div>
                          {backendAvailable ? "LIVE FROM SDK" : "SIMULATING"}
                        </span>
                      </h3>
                      <p className='text-slate-400 text-xs font-bold uppercase tracking-widest mt-1'>
                        Real-time incoming telemetry log
                      </p>
                    </div>
                  </div>

                  <div className='space-y-3 relative z-10 h-[220px] overflow-y-auto custom-scrollbar-dark pr-4'>
                    {activeProject.recentEvents.length > 0 ? (
                      activeProject.recentEvents.map((event) => (
                        <div
                          key={event.id}
                          className='flex items-center justify-between p-3.5 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-colors animate-in slide-in-from-right-2'
                        >
                          <div className='flex items-center gap-4'>
                            <div
                              className={`p-2 rounded-xl ${
                                event.type === "auth"
                                  ? "bg-indigo-500/20 text-indigo-400"
                                  : event.type === "pageview"
                                    ? "bg-emerald-500/20 text-emerald-400"
                                    : "bg-slate-500/20 text-slate-400"
                              }`}
                            >
                              {event.type === "auth" ? (
                                <ShieldCheck size={16} />
                              ) : event.type === "pageview" ? (
                                <Eye size={16} />
                              ) : event.type === "click" ? (
                                <MousePointer2 size={16} />
                              ) : (
                                <Activity size={16} />
                              )}
                            </div>
                            <div>
                              <p className='text-sm font-bold text-white capitalize'>
                                {event.type.replace("_", " ")}
                              </p>
                              <p className='text-[10px] text-slate-500 font-bold'>
                                {event.page}
                              </p>
                            </div>
                          </div>
                          <div className='text-right'>
                            <p className='text-[10px] text-slate-400 font-mono'>
                              {typeof event.timestamp === "string"
                                ? event.timestamp
                                : new Date(
                                    event.timestamp
                                  ).toLocaleTimeString()}
                            </p>
                            <p className='text-[9px] text-slate-600 font-bold tracking-widest uppercase'>
                              ID: {event.id}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className='h-full flex flex-col items-center justify-center text-slate-500 space-y-4'>
                        <Terminal size={40} className='opacity-20' />
                        <p className='text-sm font-medium'>
                          Waiting for events...
                        </p>
                        {!backendAvailable && (
                          <p className='text-[10px] text-slate-400'>
                            Install SDK to receive real data
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className='bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col justify-between overflow-hidden relative group transition-all duration-300'>
                  <div>
                    <h3 className='text-lg font-black text-slate-900 dark:text-white mb-2 transition-colors'>
                      Performance Score
                    </h3>
                    <p className='text-xs text-slate-500 dark:text-slate-400 font-medium transition-colors'>
                      Aggregate Core Web Vitals.
                    </p>
                  </div>
                  <div className='py-10 text-center relative'>
                    <span className='text-8xl font-black text-slate-900 dark:text-white tracking-tighter transition-colors'>
                      98
                    </span>
                    <span className='text-xl font-bold text-emerald-500 absolute top-10 right-10'>
                      /100
                    </span>
                    <div className='flex justify-center gap-2 mt-4'>
                      {["LCP", "FID", "CLS"].map((metric) => (
                        <span
                          key={metric}
                          className='px-3 py-1 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-full text-[10px] font-black'
                        >
                          {metric} PASS
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className='absolute bottom-[-40px] left-[-40px] w-32 h-32 bg-indigo-50 dark:bg-indigo-900/10 rounded-full blur-3xl group-hover:bg-indigo-100 dark:group-hover:bg-indigo-900/20 transition-colors duration-1000'></div>
                </div>
              </div>

              {/* STATS TILES */}
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
                <StatsCard
                  label='Total Visits'
                  value={activeProject.analytics.totalVisitors.toLocaleString()}
                  change={backendAvailable ? "Live" : "Simulated"}
                  isPositive={true}
                  icon={<Eye size={20} />}
                />
                <StatsCard
                  label='Active Today'
                  value={activeProject.analytics.dailyActiveUsers.toLocaleString()}
                  change='+12%'
                  isPositive={true}
                  icon={<Users size={20} />}
                />
                <StatsCard
                  label='Auth Sessions'
                  value={activeProject.analytics.authenticatedUsers.toLocaleString()}
                  icon={<UserCheck size={20} />}
                />
                <StatsCard
                  label='Avg. Session'
                  value={activeProject.analytics.avgSessionDuration}
                  icon={<Clock size={20} />}
                />
              </div>

              {/* TRAFFIC CHARTS */}
              <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
                <div className='lg:col-span-2 bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] shadow-sm border border-slate-100 dark:border-slate-800 transition-colors'>
                  <div className='flex items-center justify-between mb-10'>
                    <div>
                      <h3 className='text-xl font-black text-slate-900 dark:text-white tracking-tight'>
                        Traffic Velocity
                      </h3>
                      <p className='text-xs text-slate-500 dark:text-slate-400 font-medium transition-colors'>
                        Session frequency (24h).
                      </p>
                    </div>
                    <select className='bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-400 outline-none transition-colors'>
                      <option>Real-time (Auto)</option>
                      <option>Last 7 Days</option>
                    </select>
                  </div>
                  <div className='h-[350px]'>
                    <ResponsiveContainer width='100%' height='100%'>
                      <AreaChart data={chartData}>
                        <defs>
                          <linearGradient
                            id='colorTraffic'
                            x1='0'
                            y1='0'
                            x2='0'
                            y2='1'
                          >
                            <stop
                              offset='5%'
                              stopColor='#6366f1'
                              stopOpacity={0.15}
                            />
                            <stop
                              offset='95%'
                              stopColor='#6366f1'
                              stopOpacity={0}
                            />
                          </linearGradient>
                        </defs>
                        <CartesianGrid
                          strokeDasharray='3 3'
                          vertical={false}
                          stroke={
                            theme === "dark" ||
                            (theme === "system" &&
                              window.matchMedia("(prefers-color-scheme: dark)")
                                .matches)
                              ? "#1e293b"
                              : "#f1f5f9"
                          }
                        />
                        <XAxis
                          dataKey='name'
                          axisLine={false}
                          tickLine={false}
                          tick={{
                            fill: "#94a3b8",
                            fontSize: 10,
                            fontWeight: "bold"
                          }}
                          dy={10}
                        />
                        <YAxis
                          axisLine={false}
                          tickLine={false}
                          tick={{
                            fill: "#94a3b8",
                            fontSize: 10,
                            fontWeight: "bold"
                          }}
                          dx={-10}
                        />
                        <Tooltip
                          contentStyle={{
                            borderRadius: "20px",
                            border: "none",
                            boxShadow: "0 25px 50px -12px rgb(0 0 0 / 0.15)",
                            padding: "16px",
                            fontWeight: "bold",
                            backgroundColor:
                              theme === "dark" ||
                              (theme === "system" &&
                                window.matchMedia(
                                  "(prefers-color-scheme: dark)"
                                ).matches)
                                ? "#0f172a"
                                : "#ffffff",
                            color:
                              theme === "dark" ||
                              (theme === "system" &&
                                window.matchMedia(
                                  "(prefers-color-scheme: dark)"
                                ).matches)
                                ? "#ffffff"
                                : "#000000"
                          }}
                        />
                        <Area
                          type='monotone'
                          dataKey='value'
                          stroke='#6366f1'
                          strokeWidth={4}
                          fillOpacity={1}
                          fill='url(#colorTraffic)'
                          animationDuration={2000}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className='bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] shadow-sm border border-slate-100 dark:border-slate-800 transition-colors'>
                  <h3 className='text-xl font-black text-slate-900 dark:text-white mb-2 tracking-tight transition-colors'>
                    Retention Funnel
                  </h3>
                  <p className='text-xs text-slate-500 dark:text-slate-400 font-medium mb-8 transition-colors'>
                    User conversion path.
                  </p>

                  <div className='space-y-8'>
                    {activeProject.analytics.dropoutPoints.length > 0 ? (
                      activeProject.analytics.dropoutPoints.map((point, i) => (
                        <div key={i} className='group cursor-default'>
                          <div className='flex justify-between items-end mb-2.5'>
                            <p className='text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest group-hover:text-slate-900 dark:group-hover:text-white transition-colors'>
                              {point.page}
                            </p>
                            <p className='text-sm font-black text-slate-900 dark:text-white transition-colors'>
                              {100 - point.percentage}% Keep
                            </p>
                          </div>
                          <div className='h-3 w-full bg-slate-50 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-100 dark:border-slate-800 transition-colors'>
                            <div
                              className='h-full bg-indigo-600 rounded-full transition-all duration-1000 shadow-[0_0_15px_rgba(99,102,241,0.3)]'
                              style={{ width: `${100 - point.percentage}%` }}
                            />
                          </div>
                          <p className='text-[10px] font-bold text-rose-500 mt-2 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1'>
                            <AlertTriangle size={10} />{" "}
                            {point.dropouts.toLocaleString()} users dropped
                          </p>
                        </div>
                      ))
                    ) : (
                      <div className='h-[300px] flex flex-col items-center justify-center text-center p-8 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-dashed border-slate-200 dark:border-slate-700 opacity-60'>
                        <Layout size={40} className='mb-4 text-slate-400' />
                        <p className='text-sm font-bold text-slate-600 dark:text-slate-300'>
                          No Funnel Data
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className='flex flex-col items-center justify-center py-20 text-center'>
              <div className='w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6'>
                <Globe size={40} className='text-slate-400' />
              </div>
              <h3 className='text-2xl font-black text-slate-900 dark:text-white mb-2'>
                No Projects Yet
              </h3>
              <p className='text-slate-500 dark:text-slate-400 mb-8 max-w-md'>
                Add your first application to start tracking real analytics
                data.
              </p>
              <button
                onClick={() => setShowAddModal(true)}
                className='flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold transition-all'
              >
                <Plus size={20} />
                Add Your First App
              </button>
            </div>
          )}
        </div>
      </main>

      <FloatingChat />

      {/* Add App Modal */}
      {showAddModal && (
        <div className='fixed inset-0 bg-slate-900/60 dark:bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-4'>
          <div className='bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl w-full max-w-md p-10 animate-in zoom-in-95 duration-300 border border-white/20 dark:border-slate-800 transition-colors'>
            <h2 className='text-2xl font-black text-slate-900 dark:text-white mb-2'>
              Add New Application
            </h2>
            <p className='text-sm text-slate-500 dark:text-slate-400 mb-8 font-medium'>
              Enter your app URL to generate tracking code
            </p>

            <div className='space-y-4'>
              <div>
                <label className='block text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3'>
                  Application URL
                </label>
                <input
                  type='url'
                  value={newAppUrl}
                  onChange={(e) => setNewAppUrl(e.target.value)}
                  placeholder='https://yourapp.com'
                  className='w-full px-5 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-sm font-bold text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500 outline-none transition-all'
                />
              </div>

              <button
                onClick={handleAddApp}
                disabled={!newAppUrl}
                className='w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 dark:disabled:bg-slate-800 text-white rounded-2xl font-bold text-sm transition-all shadow-lg shadow-indigo-100 dark:shadow-none'
              >
                Generate Tracking ID
              </button>

              <button
                onClick={() => setShowAddModal(false)}
                className='w-full py-4 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 font-bold text-sm transition-colors'
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Main App with Router
const AppContent: React.FC = () => {
  const { isAuthModalOpen } = useAuth();

  return (
    <Router>
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route
          path='/dashboard'
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
      {isAuthModalOpen && <AuthModal />}
    </Router>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
