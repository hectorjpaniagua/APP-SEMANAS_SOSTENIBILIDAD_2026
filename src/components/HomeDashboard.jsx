import React from 'react';
import { QrCode, Clock, Map as MapIcon, Calendar, HelpCircle, MessageCircle, Trophy } from 'lucide-react';

const HomeDashboard = ({ user, t, setView, handleWhatsApp }) => (
  <div className="p-6 pb-32 space-y-6 animate-in fade-in duration-500">
    <header className="flex justify-between items-center">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Hola, {user?.name.split(' ')[0] || 'Visitante'} 👋</h2>
        <p className="text-sm text-slate-500 italic">Sumando sostenemos el futuro</p>
      </div>
      <button onClick={() => setView('ticket')} className="bg-emerald-100 p-3 rounded-2xl text-emerald-600 hover:bg-emerald-200 transition-all shadow-sm">
        <QrCode size={24} />
      </button>
    </header>

    <div className="bg-linear-to-r from-emerald-600 to-emerald-500 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
      <div className="relative z-10">
        <span className="bg-white/20 text-xs px-2 py-1 rounded-lg font-bold backdrop-blur-md uppercase tracking-wide">Próxima Sesión</span>
        <h3 className="text-xl font-bold mt-2">Inauguración Oficial</h3>
        <div className="flex items-center gap-4 mt-4 text-sm opacity-90">
          <div className="flex items-center gap-1"><Clock size={16} /> 09:00 AM</div>
          <div className="flex items-center gap-1"><MapIcon size={16} /> Salón Sheraton</div>
        </div>
      </div>
      <div className="absolute top-0 right-0 p-4 opacity-20"><Calendar size={100} /></div>
    </div>

    <div className="bg-white p-6 rounded-3xl border border-emerald-100 shadow-sm flex items-center gap-4">
      <div className="bg-emerald-100 p-3 rounded-2xl text-emerald-600"><HelpCircle size={32} /></div>
      <div className="flex-1">
        <h3 className="font-bold text-slate-800 leading-tight">{t.supportChannel}</h3>
        <p className="text-xs text-slate-500 mt-1">{t.supportDesc}</p>
        <button onClick={handleWhatsApp} className="mt-3 flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-emerald-700 transition-all shadow-md">
          <MessageCircle size={14} /> {t.contactWA}
        </button>
      </div>
    </div>

    <div className="grid grid-cols-2 gap-4">
      <button onClick={() => setView('agenda')} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center text-center hover:bg-emerald-50 transition-colors">
        <Calendar className="text-emerald-500 mb-2" size={32} />
        <span className="font-bold text-slate-700 text-sm">{t.agenda}</span>
      </button>
      <button onClick={() => setView('stands')} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center text-center hover:bg-emerald-50 transition-colors">
        <Trophy className="text-amber-500 mb-2" size={32} />
        <span className="font-bold text-slate-700 text-sm">Gamificación</span>
      </button>
    </div>
  </div>
);

export default HomeDashboard;