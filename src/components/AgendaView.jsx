import React from 'react';
import { Calendar, ChevronRight } from 'lucide-react';
import { INITIAL_AGENDA } from '../data/constants';

const AgendaView = ({ t, setView }) => (
  <div className="p-6 pb-24">
    <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
      <Calendar className="text-emerald-600" /> {t.agenda}
    </h2>
    <div className="space-y-4">
      {INITIAL_AGENDA.map(item => (
        <div key={item.id} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex gap-4 items-start">
          <div className="bg-emerald-50 text-emerald-700 p-3 rounded-2xl flex flex-col items-center justify-center min-w-[70px]">
            <span className="text-xs font-bold">{item.time}</span>
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-slate-800 text-sm">{item.title}</h4>
            <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-wider">{item.speaker}</p>
            <p className="text-[10px] text-emerald-600 font-bold">{item.room}</p>
          </div>
        </div>
      ))}
    </div>
    <button onClick={() => setView('home')} className="mt-8 text-emerald-600 font-bold flex items-center gap-2">
      <ChevronRight className="rotate-180" size={20} /> {t.back}
    </button>
  </div>
);

export default AgendaView;