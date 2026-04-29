import React, { useState, useEffect, useMemo } from 'react';
import { 
  QrCode, 
  Calendar, 
  Users, 
  Map as MapIcon, 
  Trophy, 
  Image as ImageIcon, 
  Settings, 
  LogOut, 
  Star, 
  Clock,
  Globe,
  BarChart3,
  UserPlus,
  CheckCircle,
  Camera,
  MessageCircle, 
  HelpCircle,
  Building2,
  Bell,
  Upload,
  Download,
  PieChart,
  Activity
} from 'lucide-react';

import { translations, INITIAL_SPEAKERS, INITIAL_AGENDA, INITIAL_STANDS } from './data/constants';
// View Components
import LandingView from './components/LandingView';
import RegisterForm from './components/RegisterForm';
import TicketView from './components/TicketView';
import AgendaView from './components/AgendaView';
import SpeakersView from './components/SpeakersView';
import HomeDashboard from './components/HomeDashboard';
import StandsView from './components/StandsView';
import MapView from './components/MapView';
import AdminView from './components/AdminView';

// --- CONFIGURACIÓN DE IDIOMAS ---

// Translations moved to constants

// --- DATOS MOCK ---
  //INITIAL SPEAKERS moved to constants

 //INITIAL_AGENDA moved to constants 

  //INITIAL STANDS moved to constants 

const App = () => {
  const [lang, setLang] = useState('es');
  const [view, setView] = useState('landing'); 
  const [user, setUser] = useState(null);
  const [stands, setStands] = useState(INITIAL_STANDS);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [adminTab, setAdminTab] = useState('metrics'); 
  
  const t = translations[lang];
  const waNumber = "50370000000"; 

  useEffect(() => {
    const targetDate = new Date("2026-10-21T08:00:00").getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleLogin = () => {
    setUser({
      name: "Invitado Fundemas",
      email: "participante@fundemas.org",
      org: "Entidad Visitante",
      role: "Delegado",
      id: "FDM-2026-APP"
    });
    setView('home');
  };

  const handleWhatsApp = () => {
    const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(t.waMessage)}`;
    window.open(url, '_blank');
  };

  const handleVote = (id) => {
    setStands(prev => prev.map(s => s.id === id ? { ...s, votes: s.votes + 1 } : s));
  };

  const NavItem = ({ icon: Icon, label, target }) => (
    <button 
      onClick={() => setView(target)}
      className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${view === target ? 'text-emerald-600 bg-emerald-50' : 'text-slate-500 hover:bg-slate-50'}`}
    >
      <Icon size={24} />
      <span className="text-[10px] mt-1 font-medium">{label}</span>
    </button>
  );

  // --- VISTAS ESPECÍFICAS ---
    // All views were moved to Components

  const renderView = () => {
    //Shared props to keep the code clean
    const sharedProps = { t, setView };
    switch (view) {
      case 'landing': 
        return <LandingView {...sharedProps} timeLeft={timeLeft} setLang={setLang} lang={lang} />;
      case 'login':
        return <RegisterForm {...sharedProps} setUser={setUser} handleLogin={handleLogin} />;
      case 'ticket':
        return <TicketView {...sharedProps} user={user} />;
      case 'agenda':
        return <AgendaView {...sharedProps} />;
      case 'stands':
        return <StandsView {...sharedProps} stands={stands} handleVote={handleVote} />;
      case 'map':
        return <MapView {...sharedProps} />;
      case 'admin':
        return <AdminView {...sharedProps} adminTab={adminTab} setAdminTab={setAdminTab} />;
      case 'speakers':
        return <SpeakersView {...sharedProps} />;
      case 'home':
      default: 
        return <HomeDashboard {...sharedProps} user={user} handleWhatsApp={handleWhatsApp} />;
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-slate-50 shadow-2xl relative font-sans text-slate-800 border-x border-slate-100">
      {!['landing', 'login', 'ticket', 'admin'].includes(view) && (
        <button onClick={handleWhatsApp} className="fixed bottom-24 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl animate-bounce hover:scale-110 transition-transform active:scale-90 border-4 border-white">
          <MessageCircle size={32} />
        </button>
      )}
      <button onClick={() => setLang(l => l === 'es' ? 'en' : 'es')} className="fixed top-4 right-4 z-50 bg-white/80 backdrop-blur-md p-2 rounded-full shadow-lg border border-slate-200 text-slate-600 flex items-center gap-2 px-3 active:scale-95 transition-all">
        <Globe size={18} />
        <span className="text-xs font-black uppercase">{lang}</span>
      </button>
      <div className="min-h-screen">{renderView()}</div>
      {!['landing', 'login', 'ticket', 'admin'].includes(view) && (
        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/90 backdrop-blur-lg border-t border-slate-100 px-6 py-3 flex justify-between items-center z-40 rounded-t-[2.5rem] shadow-lg">
          <NavItem icon={Calendar} label={t.agenda} target="agenda" />
          <NavItem icon={Users} label={t.speakers} target="speakers" />
          <div className="relative -top-6">
            <button onClick={() => setView('home')} className={`p-4 rounded-full shadow-xl transition-all ${view === 'home' ? 'bg-emerald-600 text-white scale-110' : 'bg-white text-emerald-600'}`}>
              <Globe size={28} />
            </button>
          </div>
          <NavItem icon={MapIcon} label={t.map} target="map" />
          <NavItem icon={Trophy} label="Stands" target="stands" />
        </nav>
      )}
    </div>
  );
};

export default App;