import React from 'react';
import { Globe, ChevronRight, ExternalLink } from 'lucide-react';

const LandingView = ({ t, timeLeft, setView, setLang, lang }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-8 animate-in fade-in duration-700">
      {/* 10th Anniversary Badge */}
      <div className="relative">
        <div className="absolute -inset-4 bg-emerald-500/20 blur-2xl rounded-full animate-pulse" />
        <div className="relative bg-white p-6 rounded-[2.5rem] shadow-2xl border border-emerald-100">
          <div className="w-24 h-24 bg-emerald-600 rounded-3xl flex items-center justify-center mb-4 mx-auto rotate-3 shadow-lg">
            <span className="text-white text-4xl font-black">10</span>
          </div>
          <h1 className="text-2xl font-black text-slate-800 leading-tight">
            {t.title}
          </h1>
        </div>
      </div>

      {/* Countdown Timer */}
      <div className="grid grid-cols-4 gap-3 w-full max-w-sm">
        {[
          { label: t.days, value: timeLeft.days },
          { label: t.hours, value: timeLeft.hours },
          { label: t.mins, value: timeLeft.minutes },
          { label: t.secs, value: timeLeft.seconds }
        ].map((unit, i) => (
          <div key={i} className="bg-white/50 backdrop-blur-md p-3 rounded-2xl border border-white/50 shadow-sm">
            <div className="text-xl font-black text-emerald-600">{unit.value}</div>
            <div className="text-[10px] uppercase tracking-wider font-bold text-slate-500">{unit.label}</div>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="w-full max-w-sm space-y-4">
        <button 
          onClick={() => setView('login')}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 px-8 rounded-2xl shadow-lg shadow-emerald-200 transition-all active:scale-95 flex items-center justify-center gap-3 group"
        >
          {t.loginGoogle}
          <ChevronRight className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
      
      {/* Rest of your landing code... */}
    </div>
  );
};

export default LandingView;