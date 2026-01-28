import React, { useState } from "react";
import {
  Copy,
  Check,
  Code2,
  Terminal,
  Download,
  ExternalLink
} from "lucide-react";

interface TrackingWizardProps {
  trackingId: string;
}

const TrackingWizard: React.FC<TrackingWizardProps> = ({ trackingId }) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"html" | "npm" | "react">("html");

  // HTML snippet for direct embedding
  const htmlSnippet = `<!-- Kith Analytics SDK - Real-time tracking -->
<script>
  (function(w,d,s,i){
    w.kith=w.kith||function(){(w.kith.q=w.kith.q||[]).push(arguments)};
    var f=d.getElementsByTagName(s)[0],j=d.createElement(s);
    j.async=true;j.src='https://cdn.kith-insights.com/sdk.js';
    f.parentNode.insertBefore(j,f);
    kith('init', '${trackingId}');
    kith('track', 'pageview');
  })(window,document,'script');
</script>`;

  // NPM snippet
  const npmSnippet = `npm install @kith/analytics-sdk

// In your app
import { KithAnalytics } from '@kith/analytics-sdk';

const analytics = new KithAnalytics({
  trackingId: '${trackingId}',
  apiUrl: 'http://localhost:3001/api/v1'
});

analytics.init();
analytics.trackPageView();`;

  // React hook snippet
  const reactSnippet = `import { useKithAnalytics } from '@kith/analytics-sdk/react';

function App() {
  const { track, trackEvent } = useKithAnalytics({
    trackingId: '${trackingId}'
  });

  const handleClick = () => {
    trackEvent('button_click', { button: 'submit' });
  };

  return <button onClick={handleClick}>Click me</button>;
}`;

  const currentSnippet =
    activeTab === "html"
      ? htmlSnippet
      : activeTab === "npm"
        ? npmSnippet
        : reactSnippet;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(currentSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadSDK = () => {
    // Create a downloadable blob of the SDK
    const sdkContent = `/**
 * Kith Analytics SDK
 * Downloaded from Kith Dashboard
 * Tracking ID: ${trackingId}
 */
${htmlSnippet}
`;
    const blob = new Blob([sdkContent], { type: "text/javascript" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "kith-analytics-sdk.js";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className='bg-slate-900 dark:bg-slate-950 rounded-[2rem] overflow-hidden border border-slate-800 shadow-2xl transition-colors'>
      <div className='p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/50'>
        <div className='flex items-center gap-3 text-slate-300'>
          <Terminal size={18} className='text-indigo-400' />
          <span className='text-[10px] font-black uppercase tracking-widest'>
            Installation Snippet
          </span>
        </div>
        <div className='flex items-center gap-2'>
          <button
            onClick={downloadSDK}
            className='flex items-center gap-2 px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all'
            title='Download SDK file'
          >
            <Download size={14} />
            SDK File
          </button>
          <button
            onClick={copyToClipboard}
            className='flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all active:scale-95'
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? "COPIED!" : "COPY CODE"}
          </button>
        </div>
      </div>

      {/* Tab navigation */}
      <div className='flex border-b border-slate-800'>
        <button
          onClick={() => setActiveTab("html")}
          className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider transition-colors ${
            activeTab === "html"
              ? "bg-indigo-600/20 text-indigo-400 border-b-2 border-indigo-500"
              : "text-slate-500 hover:text-slate-300"
          }`}
        >
          <Code2 size={14} className='inline mr-2' />
          HTML Script
        </button>
        <button
          onClick={() => setActiveTab("npm")}
          className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider transition-colors ${
            activeTab === "npm"
              ? "bg-indigo-600/20 text-indigo-400 border-b-2 border-indigo-500"
              : "text-slate-500 hover:text-slate-300"
          }`}
        >
          <Download size={14} className='inline mr-2' />
          NPM Package
        </button>
        <button
          onClick={() => setActiveTab("react")}
          className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider transition-colors ${
            activeTab === "react"
              ? "bg-indigo-600/20 text-indigo-400 border-b-2 border-indigo-500"
              : "text-slate-500 hover:text-slate-300"
          }`}
        >
          <Code2 size={14} className='inline mr-2' />
          React Hook
        </button>
      </div>

      <div className='p-8'>
        <p className='text-sm text-slate-400 mb-6 font-medium leading-relaxed'>
          {activeTab === "html" && (
            <>
              Paste this code inside the{" "}
              <code className='text-indigo-300 bg-indigo-500/10 px-1.5 py-0.5 rounded'>
                &lt;head&gt;
              </code>{" "}
              tag of your application to begin monitoring real-time visits.
            </>
          )}
          {activeTab === "npm" && (
            <>
              Install via npm and import in your JavaScript/TypeScript
              application for better type safety and modern module support.
            </>
          )}
          {activeTab === "react" && (
            <>
              Use the React hook for seamless integration with React
              applications. Automatically handles component lifecycle.
            </>
          )}
        </p>
        <pre className='text-[11px] font-mono text-indigo-300 overflow-x-auto whitespace-pre p-6 bg-black/40 rounded-2xl leading-relaxed border border-indigo-500/20 custom-scrollbar-dark'>
          {currentSnippet}
        </pre>
      </div>

      <div className='px-8 pb-8'>
        <div className='bg-slate-800/50 rounded-xl p-4 border border-slate-700'>
          <h4 className='text-xs font-black text-slate-300 uppercase tracking-widest mb-3 flex items-center gap-2'>
            <ExternalLink size={14} />
            Tracked Events
          </h4>
          <div className='grid grid-cols-2 gap-2 text-[10px]'>
            <div className='flex items-center gap-2 text-slate-400'>
              <span className='w-1.5 h-1.5 rounded-full bg-emerald-500'></span>
              Page Views
            </div>
            <div className='flex items-center gap-2 text-slate-400'>
              <span className='w-1.5 h-1.5 rounded-full bg-indigo-500'></span>
              Click Events
            </div>
            <div className='flex items-center gap-2 text-slate-400'>
              <span className='w-1.5 h-1.5 rounded-full bg-amber-500'></span>
              Form Submissions
            </div>
            <div className='flex items-center gap-2 text-slate-400'>
              <span className='w-1.5 h-1.5 rounded-full bg-rose-500'></span>
              Authentication
            </div>
            <div className='flex items-center gap-2 text-slate-400'>
              <span className='w-1.5 h-1.5 rounded-full bg-cyan-500'></span>
              Session Duration
            </div>
            <div className='flex items-center gap-2 text-slate-400'>
              <span className='w-1.5 h-1.5 rounded-full bg-violet-500'></span>
              Custom Events
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackingWizard;
