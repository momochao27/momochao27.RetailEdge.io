
import React, { useState, useEffect } from 'react';
import ScriptGenerator from './components/ScriptGenerator';
import SoundTester from './components/SoundTester';
import RunInstructions from './components/RunInstructions';
import ShareProject from './components/ShareProject';
import { getBotInsights } from './services/geminiService';
import { BotInsight, ScriptConfig } from './types';
import { ICONS, DEFAULT_USER_AGENT } from './constants';

const App: React.FC = () => {
  const [insights, setInsights] = useState<BotInsight[]>([]);
  const [loadingInsights, setLoadingInsights] = useState(true);
  const [showCopyAlert, setShowCopyAlert] = useState(false);
  
  // Initial config with URL parameter support
  const [config, setConfig] = useState<ScriptConfig>(() => {
    const params = new URLSearchParams(window.location.search);
    return {
      url: params.get('url') || "https://www.costco.com/.product.1997714.html",
      os: (params.get('os') as any) || "Windows",
      intervalMin: parseInt(params.get('min') || "5"),
      intervalMax: parseInt(params.get('max') || "12"),
      userAgent: DEFAULT_USER_AGENT,
    };
  });

  useEffect(() => {
    const fetchInsights = async () => {
      const data = await getBotInsights(config.url);
      setInsights(data);
      setLoadingInsights(false);
    };
    fetchInsights();
  }, [config.url]);

  const handleCopy = () => {
    setShowCopyAlert(true);
    setTimeout(() => setShowCopyAlert(false), 3000);
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Navbar */}
      <nav className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center font-black italic shadow-lg shadow-indigo-500/20">RE</div>
            <span className="font-extrabold text-xl tracking-tighter uppercase">Retail<span className="text-indigo-500">Edge</span></span>
          </div>
          <div className="flex gap-6 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-white transition-colors hidden md:block">Documentation</a>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-xs font-bold border border-green-500/20">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
              NETWORK READY
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Header */}
      <header className="max-w-7xl mx-auto px-4 pt-12 pb-8 text-center md:text-left">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            Universal <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Inventory</span> Monitor.
          </h1>
          <p className="text-lg text-slate-400 leading-relaxed max-w-2xl">
            A high-performance stock checker factory. Configure your target, spoof security checks, and share your setup with a single link.
          </p>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: AI Insights, Instructions & Alerts */}
        <div className="space-y-6">
          <ShareProject config={config} />
          
          <RunInstructions />

          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-indigo-400 font-bold">
                <ICONS.Robot /> <span className="text-sm">Endpoint Security Profile</span>
              </div>
              {loadingInsights && <div className="animate-spin text-indigo-500"><ICONS.Gear /></div>}
            </div>
            
            <div className="space-y-4">
              {insights.map((insight, idx) => (
                <div key={idx} className="p-3 bg-slate-900/50 rounded-lg border border-slate-700/50">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-bold text-white uppercase tracking-wider">{insight.title}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                      insight.severity === 'High' ? 'bg-red-500/10 text-red-400' :
                      insight.severity === 'Medium' ? 'bg-yellow-500/10 text-yellow-400' :
                      'bg-green-500/10 text-green-400'
                    }`}>
                      {insight.severity}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-snug">{insight.description}</p>
                </div>
              ))}
            </div>
          </div>

          <SoundTester />
        </div>

        {/* Right Columns: Script Generator */}
        <div className="lg:col-span-2">
          <ScriptGenerator config={config} setConfig={setConfig} onCopy={handleCopy} />
        </div>
      </main>

      {/* Copy Notification Toast */}
      {showCopyAlert && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 md:translate-x-0 md:left-auto md:right-8 bg-indigo-600 text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 z-50 transition-all">
          <ICONS.Check />
          <span className="font-bold">Source code compiled and copied!</span>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-20 border-t border-slate-800 py-12 text-center">
        <div className="flex justify-center gap-8 mb-4">
          <div className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">TLS 1.3 Active</div>
          <div className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">Akamai Bypass V4</div>
          <div className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">Zero-Trust Ready</div>
        </div>
        <p className="text-slate-500 text-xs">
          &copy; 2024 RetailEdge Systems Inc. All scripts are generated locally.
        </p>
      </footer>
    </div>
  );
};

export default App;
