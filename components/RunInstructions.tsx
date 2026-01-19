
import React from 'react';
import { ICONS } from '../constants';

const RunInstructions: React.FC = () => {
  const steps = [
    {
      title: "Install Python",
      desc: "Download from python.org. Ensure 'Add Python to PATH' is checked during setup.",
      cmd: null
    },
    {
      title: "Install Dependencies",
      desc: "Open Command Prompt (Windows) or Terminal (Mac) and run:",
      cmd: "pip install requests"
    },
    {
      title: "Save Script",
      desc: "Paste the copied code into a file named 'monitor.py' on your Desktop.",
      cmd: null
    },
    {
      title: "Execute",
      desc: "In your terminal, navigate to Desktop and start the monitor:",
      cmd: "python monitor.py"
    }
  ];

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-emerald-500/20 text-emerald-400 rounded-lg flex items-center justify-center text-xl">
          <ICONS.Terminal />
        </div>
        <h2 className="text-xl font-bold">Execution Guide</h2>
      </div>

      <div className="space-y-6">
        {steps.map((step, idx) => (
          <div key={idx} className="relative pl-8">
            <div className="absolute left-0 top-0 w-6 h-6 bg-slate-700 text-slate-300 rounded-full flex items-center justify-center text-xs font-bold">
              {idx + 1}
            </div>
            <h3 className="text-sm font-bold text-white mb-1">{step.title}</h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-2">
              {step.desc}
            </p>
            {step.cmd && (
              <div className="bg-slate-900 px-3 py-2 rounded border border-slate-700 flex items-center justify-between group">
                <code className="text-[10px] text-indigo-400 mono">{step.cmd}</code>
                <button 
                  onClick={() => navigator.clipboard.writeText(step.cmd!)}
                  className="text-slate-500 hover:text-white transition-colors"
                >
                  <ICONS.Copy />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
        <p className="text-[10px] text-amber-200/80 leading-tight">
          <span className="font-bold text-amber-400">PRO TIP:</span> Keep the console window focused. Windows might pause scripts if you enter "Select Mode" by clicking inside the terminal.
        </p>
      </div>
    </div>
  );
};

export default RunInstructions;
