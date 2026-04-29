import React from 'react';
import { Trophy, Star, Building2, Heart, ChevronRight } from 'lucide-react';

const StandsView = ({ t, stands, handleVote, setView }) => (
  <div className="p-6 pb-32 animate-in fade-in duration-500">
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2">
        <Trophy className="text-amber-500" /> Expo 2026
      </h2>
      <div className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-bold">
        {stands.length} Stands
      </div>
    </div>

    <p className="text-slate-500 text-sm mb-6 italic">
      Vota por tu stand favorito y participa en la rifa de clausura.
    </p>

    <div className="grid gap-4">
      {stands.map(stand => (
        <div key={stand.id} className="bg-white p-5 rounded-[2rem] shadow-sm border border-slate-100 flex items-center gap-4 relative overflow-hidden group">
          <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-2xl font-black text-slate-300 border border-slate-100 group-hover:border-emerald-200 transition-colors">
            {stand.logo}
          </div>
          
          <div className="flex-1">
            <h4 className="font-black text-slate-800 leading-tight">{stand.name}</h4>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{stand.category}</p>
            <div className="flex items-center gap-1 mt-1">
              <Star size={12} className="fill-amber-400 text-amber-400" />
              <span className="text-xs font-black text-slate-700">{stand.rating}</span>
              <span className="text-[10px] text-slate-400 ml-1">({stand.votes} votos)</span>
            </div>
          </div>

          <button 
            onClick={() => handleVote(stand.id)}
            className="bg-emerald-50 text-emerald-600 p-3 rounded-2xl active:scale-90 transition-all hover:bg-emerald-600 hover:text-white"
          >
            <Heart size={20} className="fill-current" />
          </button>
        </div>
      ))}
    </div>

    <button onClick={() => setView('home')} className="mt-8 text-emerald-600 font-bold flex items-center gap-2">
      <ChevronRight className="rotate-180" size={20} /> {t.back}
    </button>
  </div>
);

export default StandsView;