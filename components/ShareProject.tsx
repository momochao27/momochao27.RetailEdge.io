
import React, { useState } from 'react';
import { ICONS } from '../constants';
import { ScriptConfig } from '../types';

interface Props {
  config: ScriptConfig;
}

const ShareProject: React.FC<Props> = ({ config }) => {
  const [copied, setCopied] = useState(false);

  const generateShareLink = () => {
    const baseUrl = window.location.origin + window.location.pathname;
    const params = new URLSearchParams();
    params.set('url', config.url);
    params.set('os', config.os);
    params.set('min', config.intervalMin.toString());
    params.set('max', config.intervalMax.toString());
    
    const shareUrl = `${baseUrl}?${params.toString()}`;
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-cyan-500/20 text-cyan-400 rounded-lg flex items-center justify-center text-xl">
          <i className="fa-solid fa-cloud-arrow-up"></i>
        </div>
        <h2 className="text-xl font-bold">Deployment Center</h2>
      </div>

      <div className="space-y-4">
        <div className="p-3 bg-slate-900/50 rounded-lg border border-slate-700">
          <h3 className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-2">Step 1: Configure & Share</h3>
          <p className="text-[11px] text-slate-400 mb-3">
            Click below to generate a URL that includes your current Costco target and OS settings.
          </p>
          <button 
            onClick={generateShareLink}
            className={`w-full py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-95 ${
              copied ? 'bg-green-600 text-white' : 'bg-indigo-600 hover:bg-indigo-500 text-white'
            }`}
          >
            {copied ? <><ICONS.Check /> LINK COPIED</> : <><i className="fa-solid fa-link"></i> COPY CONFIG URL</>}
          </button>
        </div>

        <div className="p-3 bg-slate-900/50 rounded-lg border border-slate-700">
          <h3 className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-2">Step 2: Go Public</h3>
          <p className="text-[11px] text-slate-400 mb-3">
            Since this is a static app, you can host it for free in seconds:
          </p>
          <div className="grid grid-cols-1 gap-2">
            <a 
              href="https://app.netlify.com/drop" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-3 p-2 bg-slate-800 rounded border border-slate-700 hover:border-cyan-500 transition-colors group"
            >
              <i className="fa-solid fa-bolt text-cyan-400"></i>
              <div className="text-left">
                <div className="text-[10px] font-bold text-white">Netlify Drop (Easiest)</div>
                <div className="text-[9px] text-slate-500">Drag & drop this folder to get a URL instantly.</div>
              </div>
            </a>
            <a 
              href="https://pages.github.com/" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-3 p-2 bg-slate-800 rounded border border-slate-700 hover:border-indigo-500 transition-colors group"
            >
              <i className="fa-brands fa-github text-white"></i>
              <div className="text-left">
                <div className="text-[10px] font-bold text-white">GitHub Pages</div>
                <div className="text-[9px] text-slate-500">Push files to a repo and enable "Pages" in Settings.</div>
              </div>
            </a>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-700">
        <div className="flex items-center gap-2 text-[10px] text-slate-500 italic">
          <i className="fa-solid fa-circle-info"></i>
          <span>Note: Users will need their own API key if you deploy to a new domain.</span>
        </div>
      </div>
    </div>
  );
};

export default ShareProject;
