
import React, { useState } from 'react';
import { ICONS } from '../constants';

const SoundTester: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const playAlert = () => {
    setIsPlaying(true);
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    const playTone = (freq: number, duration: number, delay: number, type: OscillatorType = 'sawtooth') => {
      setTimeout(() => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        
        // Slightly higher gain and faster attack for jarring effect
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + duration);
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
      }, delay);
    };

    // Rapid alternating high-intensity siren sequence
    for (let i = 0; i < 20; i++) {
      const isEven = i % 2 === 0;
      playTone(isEven ? 3500 : 1200, 0.25, i * 250, 'sawtooth');
    }

    setTimeout(() => setIsPlaying(false), 5500);
  };

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 shadow-xl h-full">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-rose-500/20 text-rose-400 rounded-lg flex items-center justify-center text-xl">
          <ICONS.Bell />
        </div>
        <h2 className="text-xl font-bold">Aggressive Alarm Test</h2>
      </div>
      
      <p className="text-slate-400 text-sm mb-6 leading-relaxed">
        <span className="text-rose-400 font-bold underline uppercase">Warning:</span> This tone is 
        designed to be extremely jarring and high-pitched to ensure you wake up. Tested for 
        Windows <code className="text-rose-400">winsound</code> compatibility.
      </p>

      <button 
        onClick={playAlert}
        disabled={isPlaying}
        className={`w-full py-4 rounded-lg font-bold flex items-center justify-center gap-3 transition-all ${
          isPlaying 
            ? 'bg-slate-700 text-slate-500 cursor-not-allowed' 
            : 'bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-900/20 animate-pulse'
        }`}
      >
        {isPlaying ? (
          <>
            <div className="animate-ping w-2 h-2 rounded-full bg-rose-400"></div>
            SIREN ACTIVE...
          </>
        ) : (
          <>
            <ICONS.Bell /> PLAY DISTURBING SIREN
          </>
        )}
      </button>

      <div className="mt-6 border-t border-slate-700 pt-6">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Disturbing Mode Active</h3>
        <ul className="text-xs text-slate-400 space-y-2">
          <li className="flex items-start gap-2">
            <span className="text-rose-400 mt-0.5">•</span>
            Uses high-frequency (3500Hz) sawtooth waves.
          </li>
          <li className="flex items-start gap-2">
            <span className="text-rose-400 mt-0.5">•</span>
            Python script will loop <code className="bg-slate-900 px-1 py-0.5 rounded text-rose-300">indefinitely</code> until stopped.
          </li>
          <li className="flex items-start gap-2">
            <span className="text-rose-400 mt-0.5">•</span>
            Alternating siren pattern prevents auditory habituation.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default SoundTester;
