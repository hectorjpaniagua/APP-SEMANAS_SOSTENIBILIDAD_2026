import React from 'react';
import { Map as MapIcon, MapPin, Navigation, Info, ChevronRight } from 'lucide-react';

const MapView = ({ t, setView }) => (
  <div className="p-6 pb-32 animate-in slide-in-from-bottom duration-500">
    <h2 className="text-2xl font-black text-slate-800 mb-6 flex items-center gap-2">
      <MapIcon className="text-emerald-600" /> {t.location || "Mapa del Evento"}
    </h2>

    <div className="bg-white p-2 rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden relative aspect-[3/4]">
      {/* Placeholder for actual Map Image or Interactive SVG */}
      <div className="w-full h-full bg-slate-50 rounded-[2rem] flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-slate-200">
        <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-4 animate-bounce">
          <MapPin size={40} />
        </div>
        <h3 className="font-black text-slate-800 mb-2">Hotel Sheraton Presidente</h3>
        <p className="text-sm text-slate-500">San Salvador, El Salvador</p>
        
        <div className="mt-8 grid grid-cols-2 gap-4 w-full">
          <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm">
            <p className="text-[10px] font-bold text-emerald-600 uppercase">Planta Baja</p>
            <p className="text-xs font-bold text-slate-700">Expo & Registro</p>
          </div>
          <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm">
            <p className="text-[10px] font-bold text-emerald-600 uppercase">Nivel 2</p>
            <p className="text-xs font-bold text-slate-700">Conferencias</p>
          </div>
        </div>
      </div>
    </div>

    <div className="mt-6 flex gap-4">
      <button className="flex-1 bg-emerald-600 text-white font-bold py-4 rounded-2xl shadow-lg flex items-center justify-center gap-2">
        <Navigation size={20} /> Abrir Waze/Maps
      </button>
    </div>

    <button onClick={() => setView('home')} className="mt-8 text-emerald-600 font-bold flex items-center gap-2">
      <ChevronRight className="rotate-180" size={20} /> {t.back}
    </button>
  </div>
);

export default MapView;