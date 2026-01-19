
import React, { useEffect } from 'react';
import { ScriptConfig } from '../types';
import { ICONS } from '../constants';

interface Props {
  config: ScriptConfig;
  setConfig: (config: ScriptConfig) => void;
  onCopy: () => void;
}

const ScriptGenerator: React.FC<Props> = ({ config, setConfig, onCopy }) => {
  const generatePython = () => {
    const alarmCode = config.os === 'Windows' 
      ? `import winsound
def play_alarm():
    # Jarring dual-tone high-frequency siren
    print("\\n[!] ALARM TRIGGERED: PRODUCT DETECTED")
    while True:
        for _ in range(10):
            winsound.Beep(3500, 150) # High screech
            winsound.Beep(1000, 150) # Low drone
        time.sleep(0.5)`
      : `import os
def play_alarm():
    print("\\n[!] ALARM TRIGGERED: PRODUCT DETECTED")
    while True:
        # Rapid high-volume spoken alerts + system beeps
        os.system('say "WAKE UP PRODUCT IS LIVE" &')
        for _ in range(5):
            os.system('printf "\\a"') # System bell
            time.sleep(0.2)
        time.sleep(0.5)`;

    return `import requests
import time
import random
${config.os === 'Windows' ? 'import winsound' : ''}

# --- RETAIL EDGE STOCK MONITOR (DISTURBING ALARM MODE) ---
# Target URL: ${config.url}
URL = "${config.url}"
HEADERS = {
    "User-Agent": "${config.userAgent}",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
    "Cache-Control": "max-age=0",
    "Upgrade-Insecure-Requests": "1"
}

${alarmCode}

def check_stock():
    session = requests.Session()
    session.headers.update(HEADERS)
    
    print(f"[*] Starting monitor for: {URL}")
    print("[*] Monitoring Interval: ${config.intervalMin}-${config.intervalMax} seconds")
    print("[*] Alarm Mode: HIGH INTENSITY\\n")
    
    attempt = 1
    while True:
        try:
            print(f"[{time.strftime('%H:%M:%S')}] Attempt {attempt}...", end="\\r")
            response = session.get(URL, timeout=10)
            content = response.text.lower()
            
            # Keywords indicating the item is NOT yet live
            dead_keywords = ["page not available", "product not found", "error 404", "we're sorry"]
            is_dead = any(kw in content for kw in dead_keywords)
            
            # Success keywords (Trigger if dead keywords vanish OR success keywords appear)
            is_live = "add to cart" in content or "in stock" in content
            
            if not is_dead or is_live:
                print("\\n[!!!] PRODUCT LIVE OR PAGE UPDATED [!!!]")
                play_alarm() # This will loop indefinitely
            
        except Exception as e:
            print(f"\\n[!] Connection Error: {e}")
            time.sleep(15)
            continue
            
        attempt += 1
        time.sleep(random.uniform(${config.intervalMin}, ${config.intervalMax}))

if __name__ == "__main__":
    check_stock()
`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatePython());
    onCopy();
  };

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-indigo-500/20 text-indigo-400 rounded-lg flex items-center justify-center text-xl">
          <ICONS.Gear />
        </div>
        <h2 className="text-xl font-bold">Script Configuration</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-1">Target URL</label>
          <input 
            type="text" 
            value={config.url}
            onChange={(e) => setConfig({...config, url: e.target.value})}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none mono text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Operating System</label>
            <select 
              value={config.os}
              onChange={(e) => setConfig({...config, os: e.target.value as any})}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              <option value="Windows">Windows 10/11</option>
              <option value="macOS">macOS</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Check Frequency (s)</label>
            <div className="flex items-center gap-2">
              <input 
                type="number" 
                value={config.intervalMin}
                onChange={(e) => setConfig({...config, intervalMin: parseInt(e.target.value) || 0})}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none text-center"
              />
              <span className="text-slate-500">-</span>
              <input 
                type="number" 
                value={config.intervalMax}
                onChange={(e) => setConfig({...config, intervalMax: parseInt(e.target.value) || 0})}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none text-center"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-400 mb-1">Advanced User-Agent</label>
          <textarea 
            rows={2}
            value={config.userAgent}
            onChange={(e) => setConfig({...config, userAgent: e.target.value})}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none mono text-xs"
          />
        </div>

        <button 
          onClick={handleCopy}
          className="w-full mt-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all active:scale-95"
        >
          <ICONS.Copy /> Copy Python Script
        </button>
      </div>

      <div className="mt-8 bg-slate-900 rounded-lg border border-slate-700 overflow-hidden">
        <div className="bg-slate-800 px-4 py-2 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-400 mono">stock_checker.py</span>
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
          </div>
        </div>
        <pre className="p-4 text-[10px] md:text-xs text-indigo-300 mono overflow-x-auto whitespace-pre">
          {generatePython()}
        </pre>
      </div>
    </div>
  );
};

export default ScriptGenerator;
