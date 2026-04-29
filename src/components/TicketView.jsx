import React from 'react';
import { 
    QrCode, 
    Download, 
    Share2, 
    Calendar, 
    MapPin, 
    User,
    ShieldCheck,
    ChevronLeft
} from 'lucide-react';

const TicketView = ({ t, user, setView }) => {
  return (
    <div className="p-6 pb-24 space-y-6 animate-in fade-in zoom-in duration-500">
      {/* Header with Back Button */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setView('home')}
          className="p-2 hover:bg-slate-100 rounded-full transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-2xl font-black text-slate-800">{t.myTicket || "Mi Ticket"}</h2>
      </div>

      {/* Ticket Card */}
      <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100 relative">
        {/* Top Branding Section */}
        <div className="bg-emerald-600 p-8 text-white text-center space-y-2 relative">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <ShieldCheck size={100} />
          </div>
          <p className="text-emerald-100 font-bold uppercase tracking-widest text-xs">Digital Pass 2026</p>
          <h3 className="text-xl font-black leading-tight">{t.title}</h3>
        </div>

        {/* QR Code Section */}
        <div className="p-8 flex flex-col items-center space-y-6 bg-white">
          <div className="bg-slate-50 p-6 rounded-4xl border-2 border-dashed border-slate-200">
            <QrCode size={180} className="text-slate-800" />
          </div>
          
          <div className="text-center space-y-1">
            <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em]">Ticket ID</p>
            <p className="text-xl font-mono font-black text-emerald-600">S-2026-9921</p>
          </div>
        </div>

        {/* User Info Section */}
        <div className="px-8 pb-8 space-y-4">
          <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
              <User size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase leading-none mb-1">{t.name}</p>
              <p className="font-bold text-slate-800 leading-none">{user?.name || "Visitante"}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
             {/* Dates & Location logic here... */}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <button className="flex items-center justify-center gap-2 bg-white border border-slate-200 p-4 rounded-2xl font-bold text-slate-600 hover:bg-slate-50 transition-all">
          <Download size={20} />
          PDF
        </button>
        <button className="flex items-center justify-center gap-2 bg-white border border-slate-200 p-4 rounded-2xl font-bold text-slate-600 hover:bg-slate-50 transition-all">
          <Share2 size={20} />
          Share
        </button>
      </div>
    </div>
  );
};

export default TicketView;