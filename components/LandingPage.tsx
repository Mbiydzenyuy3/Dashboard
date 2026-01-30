import React from "react";
import {
  Zap,
  BarChart3,
  Users,
  TrendingUp,
  ShieldCheck,
  Globe,
  Activity,
  Brain,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Eye,
  MousePointer2,
  Clock,
  Target,
  User
} from "lucide-react";
import { useAuth } from "../components/contexts/AuthContext";
import { Link } from "react-router-dom";

const LandingPage: React.FC = () => {
  const { isAuthenticated, openAuthModal, user } = useAuth();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 overflow-x-hidden font-['Inter']">
      {/* Navigation */}
      <nav className='fixed top-0 left-0 right-0 z-50 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl border-b border-slate-100 dark:border-slate-800'>
        <div className='max-w-7xl mx-auto px-6 py-4 flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div className='bg-indigo-600 p-2 rounded-xl text-white shadow-lg shadow-indigo-200 dark:shadow-none'>
              <Zap size={22} fill='white' />
            </div>
            <h1 className='font-black text-xl tracking-tighter text-slate-900 dark:text-white uppercase'>
              APPS<span className='text-indigo-600'>MONITOR</span>
            </h1>
          </div>
          <div className='hidden md:flex items-center gap-8'>
            <button
              onClick={() => scrollToSection("features")}
              className='text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors'
            >
              Features
            </button>
            <button
              onClick={() => scrollToSection("how-it-works")}
              className='text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors'
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection("why-us")}
              className='text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors'
            >
              Why AppsMonitor?
            </button>
          </div>

          {isAuthenticated ? (
            <Link
              to='/dashboard'
              className='flex items-center gap-2 px-6 py-2.5 bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 rounded-2xl text-sm font-bold transition-all shadow-lg hover:scale-105'
            >
              <User size={16} />
              {user?.name || "Dashboard"}
            </Link>
          ) : (
            <button
              onClick={openAuthModal}
              className='flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-sm font-bold transition-all shadow-lg shadow-indigo-200 dark:shadow-none hover:scale-105'
            >
              Get Started
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className='pt-32 pb-20 px-6'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center max-w-4xl mx-auto'>
            <div className='inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-950/40 rounded-full text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider mb-8'>
              <Activity size={14} />
              Real-Time Analytics Platform
            </div>
            <h1 className='text-5xl md:text-7xl font-black tracking-tighter text-slate-900 dark:text-white mb-6 leading-tight'>
              Understand Your Users
              <span className='block text-indigo-600'>Like Never Before</span>
            </h1>
            <p className='text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed'>
              AppsMonitor is a powerful real-time analytics platform that helps
              you track user behavior, identify dropout points, and get
              AI-powered insights to improve your application.
            </p>
            <div className='flex flex-col sm:flex-row items-center justify-center gap-4'>
              {isAuthenticated ? (
                <Link
                  to='/dashboard'
                  className='flex items-center gap-3 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-lg font-bold transition-all shadow-xl shadow-indigo-200 dark:shadow-none hover:scale-105'
                >
                  Go to Dashboard
                  <ArrowRight size={20} />
                </Link>
              ) : (
                <button
                  onClick={openAuthModal}
                  className='flex items-center gap-3 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-lg font-bold transition-all shadow-xl shadow-indigo-200 dark:shadow-none hover:scale-105'
                >
                  Get Started Free
                  <ArrowRight size={20} />
                </button>
              )}
              <a
                href='#features'
                className='flex items-center gap-3 px-8 py-4 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-2xl text-lg font-bold transition-all border border-slate-200 dark:border-slate-800'
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className='mt-20 relative'>
            <div className='absolute inset-0 bg-gradient-to-t from-slate-50 dark:from-slate-950 to-transparent z-10 pointer-events-none'></div>
            <div className='bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl dark:shadow-none border border-slate-100 dark:border-slate-800 overflow-hidden'>
              <div className='bg-slate-100 dark:bg-slate-800 px-6 py-4 flex items-center gap-3'>
                <div className='flex gap-2'>
                  <div className='w-3 h-3 rounded-full bg-rose-500'></div>
                  <div className='w-3 h-3 rounded-full bg-amber-500'></div>
                  <div className='w-3 h-3 rounded-full bg-emerald-500'></div>
                </div>
                <div className='flex-1 text-center'>
                  <span className='text-xs font-medium text-slate-500 dark:text-slate-400'>
                    dashboard.appsmonitor.com
                  </span>
                </div>
              </div>
              <div className='p-8 grid grid-cols-4 gap-4'>
                <div className='col-span-1 bg-slate-50 dark:bg-slate-950 rounded-2xl p-4 space-y-3'>
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className='h-10 bg-white dark:bg-slate-900 rounded-xl'
                    ></div>
                  ))}
                </div>
                <div className='col-span-3 space-y-4'>
                  <div className='grid grid-cols-4 gap-4'>
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className='h-24 bg-slate-50 dark:bg-slate-950 rounded-2xl'
                      ></div>
                    ))}
                  </div>
                  <div className='h-64 bg-slate-50 dark:bg-slate-950 rounded-2xl'></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id='features' className='py-20 px-6 bg-white dark:bg-slate-900'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl font-black tracking-tighter text-slate-900 dark:text-white mb-4'>
              Powerful Features
            </h2>
            <p className='text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto'>
              Everything you need to understand and optimize your application's
              user experience
            </p>
          </div>

          <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {/* Feature 1 */}
            <div className='group p-8 bg-slate-50 dark:bg-slate-950 rounded-[2rem] hover:bg-indigo-50 dark:hover:bg-indigo-950/20 transition-all duration-300'>
              <div className='w-14 h-14 bg-indigo-100 dark:bg-indigo-950/40 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6 group-hover:scale-110 transition-transform'>
                <Eye size={28} />
              </div>
              <h3 className='text-xl font-bold text-slate-900 dark:text-white mb-3'>
                Real-Time Monitoring
              </h3>
              <p className='text-slate-600 dark:text-slate-400'>
                Track page views, clicks, and user sessions as they happen. Get
                instant visibility into user behavior.
              </p>
            </div>

            {/* Feature 2 */}
            <div className='group p-8 bg-slate-50 dark:bg-slate-950 rounded-[2rem] hover:bg-indigo-50 dark:hover:bg-indigo-950/20 transition-all duration-300'>
              <div className='w-14 h-14 bg-indigo-100 dark:bg-indigo-950/40 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6 group-hover:scale-110 transition-transform'>
                <Brain size={28} />
              </div>
              <h3 className='text-xl font-bold text-slate-900 dark:text-white mb-3'>
                AI-Powered Insights
              </h3>
              <p className='text-slate-600 dark:text-slate-400'>
                Get intelligent recommendations powered by Google Gemini to
                improve your UX and user retention.
              </p>
            </div>

            {/* Feature 3 */}
            <div className='group p-8 bg-slate-50 dark:bg-slate-950 rounded-[2rem] hover:bg-indigo-50 dark:hover:bg-indigo-950/20 transition-all duration-300'>
              <div className='w-14 h-14 bg-indigo-100 dark:bg-indigo-950/40 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6 group-hover:scale-110 transition-transform'>
                <Target size={28} />
              </div>
              <h3 className='text-xl font-bold text-slate-900 dark:text-white mb-3'>
                Dropout Analysis
              </h3>
              <p className='text-slate-600 dark:text-slate-400'>
                Identify exactly where users leave your app and get actionable
                insights to reduce churn.
              </p>
            </div>

            {/* Feature 4 */}
            <div className='group p-8 bg-slate-50 dark:bg-slate-950 rounded-[2rem] hover:bg-indigo-50 dark:hover:bg-indigo-950/20 transition-all duration-300'>
              <div className='w-14 h-14 bg-indigo-100 dark:bg-indigo-950/40 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6 group-hover:scale-110 transition-transform'>
                <BarChart3 size={28} />
              </div>
              <h3 className='text-xl font-bold text-slate-900 dark:text-white mb-3'>
                Comprehensive Metrics
              </h3>
              <p className='text-slate-600 dark:text-slate-400'>
                Daily, monthly, and yearly active users, bounce rates, session
                duration, and more at your fingertips.
              </p>
            </div>

            {/* Feature 5 */}
            <div className='group p-8 bg-slate-50 dark:bg-slate-950 rounded-[2rem] hover:bg-indigo-50 dark:hover:bg-indigo-950/20 transition-all duration-300'>
              <div className='w-14 h-14 bg-indigo-100 dark:bg-indigo-950/40 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6 group-hover:scale-110 transition-transform'>
                <ShieldCheck size={28} />
              </div>
              <h3 className='text-xl font-bold text-slate-900 dark:text-white mb-3'>
                Easy SDK Integration
              </h3>
              <p className='text-slate-600 dark:text-slate-400'>
                Install with a single script tag, npm package, or React hook.
                Get started in minutes, not hours.
              </p>
            </div>

            {/* Feature 6 */}
            <div className='group p-8 bg-slate-50 dark:bg-slate-950 rounded-[2rem] hover:bg-indigo-50 dark:hover:bg-indigo-950/20 transition-all duration-300'>
              <div className='w-14 h-14 bg-indigo-100 dark:bg-indigo-950/40 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6 group-hover:scale-110 transition-transform'>
                <Activity size={28} />
              </div>
              <h3 className='text-xl font-bold text-slate-900 dark:text-white mb-3'>
                Live Events Feed
              </h3>
              <p className='text-slate-600 dark:text-slate-400'>
                Watch user activity unfold in real-time with a live events
                stream showing every interaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section
        id='how-it-works'
        className='py-20 px-6 bg-slate-50 dark:bg-slate-950'
      >
        <div className='max-w-7xl mx-auto'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl font-black tracking-tighter text-slate-900 dark:text-white mb-4'>
              How It Works
            </h2>
            <p className='text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto'>
              Get up and running in three simple steps
            </p>
          </div>

          <div className='grid md:grid-cols-3 gap-8'>
            {/* Step 1 */}
            <div className='relative text-center'>
              <div className='w-20 h-20 bg-indigo-600 rounded-[2rem] flex items-center justify-center text-white text-3xl font-black mx-auto mb-6 shadow-xl shadow-indigo-200 dark:shadow-none'>
                1
              </div>
              <h3 className='text-xl font-bold text-slate-900 dark:text-white mb-3'>
                Add Your App
              </h3>
              <p className='text-slate-600 dark:text-slate-400'>
                Enter your application's URL to create a new tracking project
                and get your unique tracking ID.
              </p>
              <div className='hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-slate-200 dark:bg-slate-800'>
                <ChevronRight
                  className='absolute right-0 top-1/2 -translate-y-1/2 text-slate-300'
                  size={24}
                />
              </div>
            </div>

            {/* Step 2 */}
            <div className='relative text-center'>
              <div className='w-20 h-20 bg-indigo-600 rounded-[2rem] flex items-center justify-center text-white text-3xl font-black mx-auto mb-6 shadow-xl shadow-indigo-200 dark:shadow-none'>
                2
              </div>
              <h3 className='text-xl font-bold text-slate-900 dark:text-white mb-3'>
                Install the SDK
              </h3>
              <p className='text-slate-600 dark:text-slate-400'>
                Add our lightweight SDK to your website with a single copy-paste
                or npm install command.
              </p>
              <div className='hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-slate-200 dark:bg-slate-800'>
                <ChevronRight
                  className='absolute right-0 top-1/2 -translate-y-1/2 text-slate-300'
                  size={24}
                />
              </div>
            </div>

            {/* Step 3 */}
            <div className='text-center'>
              <div className='w-20 h-20 bg-indigo-600 rounded-[2rem] flex items-center justify-center text-white text-3xl font-black mx-auto mb-6 shadow-xl shadow-indigo-200 dark:shadow-none'>
                3
              </div>
              <h3 className='text-xl font-bold text-slate-900 dark:text-white mb-3'>
                View Analytics
              </h3>
              <p className='text-slate-600 dark:text-slate-400'>
                Watch as real-time data starts flowing in. Explore metrics, get
                AI insights, and optimize your app.
              </p>
            </div>
          </div>

          <div className='text-center mt-12'>
            {isAuthenticated ? (
              <Link
                to='/dashboard'
                className='inline-flex items-center gap-3 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-lg font-bold transition-all shadow-xl shadow-indigo-200 dark:shadow-none hover:scale-105'
              >
                Go to Dashboard
                <ArrowRight size={20} />
              </Link>
            ) : (
              <button
                onClick={openAuthModal}
                className='inline-flex items-center gap-3 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-lg font-bold transition-all shadow-xl shadow-indigo-200 dark:shadow-none hover:scale-105'
              >
                Start Tracking Now
                <ArrowRight size={20} />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Why KithLive Section */}
      <section id='why-us' className='py-20 px-6 bg-white dark:bg-slate-900'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid lg:grid-cols-2 gap-16 items-center'>
            <div>
              <h2 className='text-4xl font-black tracking-tighter text-slate-900 dark:text-white mb-6'>
                Why Choose AppsMonitor?
              </h2>
              <p className='text-lg text-slate-600 dark:text-slate-400 mb-8'>
                Built for developers who care about user experience. AppsMonitor
                provides the insights you need to build better products, without
                the complexity.
              </p>

              <div className='space-y-6'>
                <div className='flex items-start gap-4'>
                  <div className='w-10 h-10 bg-emerald-100 dark:bg-emerald-950/40 rounded-xl flex items-center justify-center flex-shrink-0'>
                    <CheckCircle2
                      size={20}
                      className='text-emerald-600 dark:text-emerald-400'
                    />
                  </div>
                  <div>
                    <h4 className='font-bold text-slate-900 dark:text-white mb-1'>
                      No Credit Card Required
                    </h4>
                    <p className='text-slate-600 dark:text-slate-400 text-sm'>
                      Start tracking immediately with our generous free tier. No
                      commitment needed.
                    </p>
                  </div>
                </div>

                <div className='flex items-start gap-4'>
                  <div className='w-10 h-10 bg-emerald-100 dark:bg-emerald-950/40 rounded-xl flex items-center justify-center flex-shrink-0'>
                    <CheckCircle2
                      size={20}
                      className='text-emerald-600 dark:text-emerald-400'
                    />
                  </div>
                  <div>
                    <h4 className='font-bold text-slate-900 dark:text-white mb-1'>
                      Privacy-First Design
                    </h4>
                    <p className='text-slate-600 dark:text-slate-400 text-sm'>
                      We don't collect personal data. Focus on behavior
                      patterns, not identities.
                    </p>
                  </div>
                </div>

                <div className='flex items-start gap-4'>
                  <div className='w-10 h-10 bg-emerald-100 dark:bg-emerald-950/40 rounded-xl flex items-center justify-center flex-shrink-0'>
                    <CheckCircle2
                      size={20}
                      className='text-emerald-600 dark:text-emerald-400'
                    />
                  </div>
                  <div>
                    <h4 className='font-bold text-slate-900 dark:text-white mb-1'>
                      Developer Friendly
                    </h4>
                    <p className='text-slate-600 dark:text-slate-400 text-sm'>
                      TypeScript support, React hooks, and comprehensive
                      documentation.
                    </p>
                  </div>
                </div>

                <div className='flex items-start gap-4'>
                  <div className='w-10 h-10 bg-emerald-100 dark:bg-emerald-950/40 rounded-xl flex items-center justify-center flex-shrink-0'>
                    <CheckCircle2
                      size={20}
                      className='text-emerald-600 dark:text-emerald-400'
                    />
                  </div>
                  <div>
                    <h4 className='font-bold text-slate-900 dark:text-white mb-1'>
                      Real-Time Everything
                    </h4>
                    <p className='text-slate-600 dark:text-slate-400 text-sm'>
                      No more waiting for daily reports. See data as it happens.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className='relative'>
              <div className='bg-gradient-to-br from-indigo-600 to-violet-600 rounded-[2.5rem] p-8 text-white shadow-2xl'>
                <div className='grid grid-cols-2 gap-4 mb-6'>
                  <div className='bg-white/10 rounded-2xl p-4'>
                    <Users size={24} className='mb-2' />
                    <p className='text-3xl font-black'>50K+</p>
                    <p className='text-sm text-white/80'>Daily Events</p>
                  </div>
                  <div className='bg-white/10 rounded-2xl p-4'>
                    <TrendingUp size={24} className='mb-2' />
                    <p className='text-3xl font-black'>99.9%</p>
                    <p className='text-sm text-white/80'>Uptime</p>
                  </div>
                  <div className='bg-white/10 rounded-2xl p-4'>
                    <Globe size={24} className='mb-2' />
                    <p className='text-3xl font-black'>100+</p>
                    <p className='text-sm text-white/80'>Countries</p>
                  </div>
                  <div className='bg-white/10 rounded-2xl p-4'>
                    <Clock size={24} className='mb-2' />
                    <p className='text-3xl font-black'>2s</p>
                    <p className='text-sm text-white/80'>Latency</p>
                  </div>
                </div>
                <div className='bg-white/10 rounded-2xl p-4'>
                  <p className='text-xs font-bold uppercase tracking-wider text-white/70 mb-2'>
                    Trusted By
                  </p>
                  <div className='flex items-center gap-4'>
                    <div className='h-8 bg-white/20 rounded-lg flex-1'></div>
                    <div className='h-8 bg-white/20 rounded-lg flex-1'></div>
                    <div className='h-8 bg-white/20 rounded-lg flex-1'></div>
                    <div className='h-8 bg-white/20 rounded-lg flex-1'></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='py-20 px-6 bg-slate-50 dark:bg-slate-950'>
        <div className='max-w-4xl mx-auto text-center'>
          <div className='bg-indigo-600 dark:bg-indigo-700 rounded-[2.5rem] p-12 md:p-16 shadow-2xl dark:shadow-none relative overflow-hidden'>
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M54.627%200l.83.828-1.415%201.415L51.8%200h2.827zM5.373%200l-.83.828L5.96%202.243%208.2%200H5.374zM48.97%200l3.657%203.657-1.414%201.414L46.143%200h2.828zM11.03%200L7.372%203.657%208.787%205.07%2013.857%200H11.03zm32.284%200L49.8%206.485%2048.384%207.9l-7.9-7.9h2.83zM16.686%200L10.2%206.485%2011.616%207.9l7.9-7.9h-2.83zM22.344%200L13.858%208.485%2015.272%209.9l9.9-9.9h-2.83zM32%200l-3.314%203.314-1.414-1.414L32%200h-1.657zM39.314%200l-1.657%201.657-1.414-1.414L39.314%200h-2.83zM32%205.657L28.343%202%2026.93%203.414l5.657%205.657h-.587zM21.657%200L13.172%208.485%2014.586%209.9l9.9-9.9h-2.83zM27.314%200l-1.657%201.657-1.414-1.414L27.314%200h-2.83zM43.2%205.657L39.543%202%2038.13%203.414l5.657%205.657h-.587zM49.543%200l-1.657%201.657-1.414-1.414L49.543%200h-2.83zM54.627%205.657L50.97%202%2049.557%203.414l5.657%205.657h-.587zM54.627%205.657L51%209.314%2052.414%2010.73l3.2-3.2.828.828zM0%205.657L3.657%202%205.07%203.414%200%208.485v-2.828zM0%205.657h5.657L3.657%2011.314%200%208.485v-2.828zM11.314%205.657L14.97%202%2016.384%203.414%2011.314%208.485h-2.83zM16.97%205.657L20.627%202%2022.04%203.414%2016.97%208.485h-2.83zM22.627%205.657L26.284%202%2027.7%203.414%2022.627%208.485h-2.83zM28.284%205.657L31.94%202%2033.357%203.414%2028.284%208.485h-2.83zM33.94%205.657L37.6%202%2039.013%203.414%2033.94%208.485h-2.83zM39.6%205.657L43.257%202%2044.67%203.414%2039.6%208.485h-2.83zM45.257%205.657L48.914%202%2050.327%203.414%2045.257%208.485h-2.83zM50.914%205.657L54.57%202%2055.985%203.414%2050.914%208.485h-2.83zM0%2011.314L3.657%208%205.07%209.414%200%2014.485v-3.17zM5.657%2011.314L9.314%208%2010.727%209.414%205.657%2014.485h-2.83zM11.314%2011.314L14.97%208%2016.384%209.414%2011.314%2014.485h-2.83zM16.97%2011.314L20.627%208%2022.04%209.414%2016.97%2014.485h-2.83zM22.627%2011.314L26.284%208%2027.7%209.414%2022.627%2014.485h-2.83zM28.284%2011.314L31.94%208%2033.357%209.414%2028.284%2014.485h-2.83zM33.94%2011.314L37.6%208%2039.013%209.414%2033.94%2014.485h-2.83zM39.6%2011.314L43.257%208%2044.67%209.414%2039.6%2014.485h-2.83zM45.257%2011.314L48.914%208%2050.327%209.414%2045.257%2014.485h-2.83zM50.914%2011.314L54.57%208%2055.985%209.414%2050.914%2014.485h-2.83zM5.657%2016.97L9.314%2013.6%2010.727%2015.015%205.657%2020.085h-2.83zM11.314%2016.97L14.97%2013.6%2016.384%2015.015%2011.314%2020.085h-2.83zM16.97%2016.97L20.627%2013.6%2022.04%2015.015%2016.97%2020.085h-2.83zM22.627%2016.97L26.284%2013.6%2027.7%2015.015%2022.627%2020.085h-2.83zM28.284%2016.97L31.94%2013.6%2033.357%2015.015%2028.284%2020.085h-2.83zM33.94%2016.97L37.6%2013.6%2039.013%2015.015%2033.94%2020.085h-2.83zM39.6%2016.97L43.257%2013.6%2044.67%2015.015%2039.6%2020.085h-2.83zM45.257%2016.97L48.914%2013.6%2050.327%2015.015%2045.257%2020.085h-2.83zM50.914%2016.97L54.57%2013.6%2055.985%2015.015%2050.914%2020.085h-2.83zM0%2022.627L3.657%2019.257%205.07%2020.67%200%2025.742v-3.114zM5.657%2022.627L9.314%2019.257%2010.727%2020.67%205.657%2025.742h-2.83zM11.314%2022.627L14.97%2019.257%2016.384%2020.67%2011.314%2025.742h-2.83zM16.97%2022.627L20.627%2019.257%2022.04%2020.67%2016.97%2025.742h-2.83zM22.627%2022.627L26.284%2019.257%2027.7%2020.67%2022.627%2025.742h-2.83zM28.284%2022.627L31.94%2019.257%2033.357%2020.67%2028.284%2025.742h-2.83zM33.94%2022.627L37.6%2019.257%2039.013%2020.67%2033.94%2025.742h-2.83zM39.6%2022.627L43.257%2019.257%2044.67%2020.67%2039.6%2025.742h-2.83zM45.257%2022.627L48.914%2019.257%2050.327%2020.67%2045.257%2025.742h-2.83zM50.914%2022.627L54.57%2019.257%2055.985%2020.67%2050.914%2025.742h-2.83zM5.657%2028.284L9.314%2024.914%2010.727%2026.328%205.657%2031.4h-2.83zM11.314%2028.284L14.97%2024.914%2016.384%2026.328%2011.314%2031.4h-2.83zM16.97%2028.284L20.627%2024.914%2022.04%2026.328%2016.97%2031.4h-2.83zM22.627%2028.284L26.284%2024.914%2027.7%2026.328%2022.627%2031.4h-2.83zM28.284%2028.284L31.94%2024.914%2033.357%2026.328%2028.284%2031.4h-2.83zM33.94%2028.284L37.6%2024.914%2039.013%2026.328%2033.94%2031.4h-2.83zM39.6%2028.284L43.257%2024.914%2044.67%2026.328%2039.6%2031.4h-2.83zM45.257%2028.284L48.914%2024.914%2050.327%2026.328%2045.257%2031.4h-2.83zM50.914%2028.284L54.57%2024.914%2055.985%2026.328%2050.914%2031.4h-2.83zM0%2033.94L3.657%2030.57%205.07%2031.985%200%2037.057v-3.114zM5.657%2033.94L9.314%2030.57%2010.727%2031.985%205.657%2037.057h-2.83zM11.314%2033.94L14.97%2030.57%2016.384%2031.985%2011.314%2037.057h-2.83zM16.97%2033.94L20.627%2030.57%2022.04%2031.985%2016.97%2037.057h-2.83zM22.627%2033.94L26.284%2030.57%2027.7%2031.985%2022.627%2037.057h-2.83zM28.284%2033.94L31.94%2030.57%2033.357%2031.985%2028.284%2037.057h-2.83zM33.94%2033.94L37.6%2030.57%2039.013%2031.985%2033.94%2037.057h-2.83zM39.6%2033.94L43.257%2030.57%2044.67%2031.985%2039.6%2037.057h-2.83zM45.257%2033.94L48.914%2030.57%2050.327%2031.985%2045.257%2037.057h-2.83zM50.914%2033.94L54.57%2030.57%2055.985%2031.985%2050.914%2037.057h-2.83zM5.657%2039.6L9.314%2036.228%2010.727%2037.642%205.657%2042.714h-2.83zM11.314%2039.6L14.97%2036.228%2016.384%2037.642%2011.314%2042.714h-2.83zM16.97%2039.6L20.627%2036.228%2022.04%2037.642%2016.97%2042.714h-2.83zM22.627%2039.6L26.284%2036.228%2027.7%2037.642%2022.627%2042.714h-2.83zM28.284%2039.6L31.94%2036.228%2033.357%2037.642%2028.284%2042.714h-2.83zM33.94%2039.6L37.6%2036.228%2039.013%2037.642%2033.94%2042.714h-2.83zM39.6%2039.6L43.257%2036.228%2044.67%2037.642%2039.6%2042.714h-2.83zM45.257%2039.6L48.914%2036.228%2050.327%2037.642%2045.257%2042.714h-2.83zM50.914%2039.6L54.57%2036.228%2055.985%2037.642%2050.914%2042.714h-2.83zM0%2045.257L3.657%2041.885%205.07%2043.3%200%2048.37v-3.114zM5.657%2045.257L9.314%2041.885%2010.727%2043.3%205.657%2048.37h-2.83zM11.314%2045.257L14.97%2041.885%2016.384%2043.3%2011.314%2048.37h-2.83zM16.97%2045.257L20.627%2041.885%2022.04%2043.3%2016.97%2048.37h-2.83zM22.627%2045.257L26.284%2041.885%2027.7%2043.3%2022.627%2048.37h-2.83zM28.284%2045.257L31.94%2041.885%2033.357%2043.3%2028.284%2048.37h-2.83zM33.94%2045.257L37.6%2041.885%2039.013%2043.3%2033.94%2048.37h-2.83zM39.6%2045.257L43.257%2041.885%2044.67%2043.3%2039.6%2048.37h-2.83zM45.257%2045.257L48.914%2041.885%2050.327%2043.3%2045.257%2048.37h-2.83zM50.914%2045.257L54.57%2041.885%2055.985%2043.3%2050.914%2048.37h-2.83zM5.657%2050.914L9.314%2047.542%2010.727%2048.957%205.657%2054.028h-2.83zM11.314%2050.914L14.97%2047.542%2016.384%2048.957%2011.314%2054.028h-2.83zM16.97%2050.914L20.627%2047.542%2022.04%2048.957%2016.97%2054.028h-2.83zM22.627%2050.914L26.284%2047.542%2027.7%2048.957%2022.627%2054.028h-2.83zM28.284%2050.914L31.94%2047.542%2033.357%2048.957%2028.284%2054.028h-2.83zM33.94%2050.914L37.6%2047.542%2039.013%2048.957%2033.94%2054.028h-2.83zM39.6%2050.914L43.257%2047.542%2044.67%2048.957%2039.6%2054.028h-2.83zM45.257%2050.914L48.914%2047.542%2050.327%2048.957%2045.257%2054.028h-2.83zM50.914%2050.914L54.57%2047.542%2055.985%2048.957%2050.914%2054.028h-2.83zM0%2056.57L3.657%2053.2%205.07%2054.614%200%2059.686v-3.114zM5.657%2056.57L9.314%2053.2%2010.727%2054.614%205.657%2059.686h-2.83zM11.314%2056.57L14.97%2053.2%2016.384%2054.614%2011.314%2059.686h-2.83zM16.97%2056.57L20.627%2053.2%2022.04%2054.614%2016.97%2059.686h-2.83zM22.627%2056.57L26.284%2053.2%2027.7%2054.614%2022.627%2059.686h-2.83zM28.284%2056.57L31.94%2053.2%2033.357%2054.614%2028.284%2059.686h-2.83zM33.94%2056.57L37.6%2053.2%2039.013%2054.614%2033.94%2059.686h-2.83zM39.6%2056.57L43.257%2053.2%2044.67%2054.614%2039.6%2059.686h-2.83zM45.257%2056.57L48.914%2053.2%2050.327%2054.614%2045.257%2059.686h-2.83zM50.914%2056.57L54.57%2053.2%2055.985%2054.614%2050.914%2059.686h-2.83zM56.57%2056.57l-1.414%201.414L60%2062.8V56.57h-3.43zM60%2056.57V62.8l-3.43-3.43-1.414-1.414L60%2056.57z%22%20fill%3D%22%23ffffff%22%20fill-opacity%3D%22.05%22%20fill-rule%3D%22evenodd%22%2F%3E%3C%2Fsvg%3E')] opacity-50"></div>

            <div className='relative z-10'>
              <h2 className='text-3xl md:text-5xl font-black tracking-tighter text-white mb-6'>
                Ready to Understand Your Users?
              </h2>
              <p className='text-lg text-indigo-100 mb-10 max-w-xl mx-auto'>
                Join thousands of developers who trust KithLive to power their
                analytics. Get started in minutes, no credit card required.
              </p>
              <div className='flex flex-col sm:flex-row items-center justify-center gap-4'>
                {isAuthenticated ? (
                  <Link
                    to='/dashboard'
                    className='flex items-center gap-3 px-8 py-4 bg-white text-indigo-600 hover:bg-indigo-50 rounded-2xl text-lg font-bold transition-all shadow-xl hover:scale-105'
                  >
                    Go to Dashboard
                    <ArrowRight size={20} />
                  </Link>
                ) : (
                  <button
                    onClick={openAuthModal}
                    className='flex items-center gap-3 px-8 py-4 bg-white text-indigo-600 hover:bg-indigo-50 rounded-2xl text-lg font-bold transition-all shadow-xl hover:scale-105'
                  >
                    Get Started Free
                    <ArrowRight size={20} />
                  </button>
                )}
                <button className='px-8 py-4 bg-indigo-500 hover:bg-indigo-400 text-white rounded-2xl text-lg font-bold transition-all border-2 border-indigo-400'>
                  Contact Sales
                </button>
              </div>
              <p className='text-sm text-indigo-200 mt-6'>
                No credit card required • Free tier available • Cancel anytime
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className='py-12 px-6 bg-slate-900 dark:bg-slate-950 text-slate-400'>
        <div className='max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6'>
          <div className='flex items-center gap-3'>
            <div className='bg-indigo-600 p-2 rounded-xl text-white'>
              <Zap size={18} fill='white' />
            </div>
            <span className='font-black text-lg text-white uppercase tracking-tighter'>
              APPS<span className='text-indigo-500'>MONITOR</span>
            </span>
          </div>
          <p className='text-sm'>© 2024 AppsMonitor. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
