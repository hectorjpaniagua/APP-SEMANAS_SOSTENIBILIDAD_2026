import React from 'react';
import { Users, Globe, Download, ChevronRight } from 'lucide-react';
import { INITIAL_SPEAKERS } from '../data/constants';

const SpeakersView = ({ t, setView }) => (
  <div className="p-6 pb-32 animate-in slide-in-from-right duration-300">
    <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
      <Users className="text-emerald-600" /> {t.speakers}
    </h2>
    <div className="space-y-6">
      {INITIAL_SPEAKERS.map(sp => (
        <div key={sp.id} className="bg-white p-5 rounded-4xl shadow-sm border border-slate-100 overflow-hidden group">
          <div className="flex gap-4 items-center mb-4">
            <div className="relative">
              <img src={sp.img} alt={sp.name} className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-50" />
              <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-1 rounded-lg">
                <Globe size={10} />
              </div>
            </div>
            <div>
              <h4 className="font-black text-slate-800 leading-tight">{sp.name}</h4>
              <p className="text-xs text-emerald-600 font-bold">{sp.org}</p>
            </div>
          </div>
          <div className="bg-slate-50 p-4 rounded-2xl mb-4">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Tema Principal</p>
            <p className="text-sm font-bold text-slate-700 leading-tight">{sp.topic}</p>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed mb-4 line-clamp-2 italic">"{sp.bio}"</p>
          <div className="flex gap-2">
            <button className="flex-1 bg-emerald-600 text-white py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider">{t.viewProfile}</button>
            <button className="flex-1 bg-slate-100 text-slate-600 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1">
              <Download size={12} /> {t.downloadSlides}
            </button>
          </div>
        </div>
      ))}
    </div>
    <button onClick={() => setView('home')} className="mt-8 text-emerald-600 font-bold flex items-center gap-2">
      <ChevronRight className="rotate-180" size={20} /> {t.back}
    </button>
  </div>
);

export default SpeakersView;