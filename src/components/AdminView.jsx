import React from 'react';
import { Users, Building2, PieChart, Bell, LogOut } from 'lucide-react';

// Added props: t, adminTab, setAdminTab, and setView 
const AdminView = ({ t, adminTab, setAdminTab, setView }) => {
    return (
        <div className="p-6 pb-24 space-y-6 bg-slate-50 min-h-screen overflow-y-auto">
            <header className="flex justify-between items-center">
                <h2 className="text-2xl font-black text-slate-800">{t.admin}</h2>
                <div className="flex gap-2">
                    <button 
                        onClick={() => setAdminTab('metrics')} 
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${adminTab === 'metrics' ? 'bg-emerald-600 text-white' : 'bg-white text-slate-400'}`}
                    >
                        Métricas
                    </button>
                    <button 
                        onClick={() => setAdminTab('manage')} 
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${adminTab === 'manage' ? 'bg-emerald-600 text-white' : 'bg-white text-slate-400'}`}
                    >
                        Gestión
                    </button>
                </div>
            </header>

            {adminTab === 'metrics' ? (
                <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
                            <div className="bg-emerald-100 w-8 h-8 rounded-lg flex items-center justify-center text-emerald-600 mb-2">
                                <Users size={18} />
                            </div>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{t.registered}</p>
                            <p className="text-2xl font-black text-slate-800">2,482</p>
                        </div>
                        <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
                            <div className="bg-blue-100 w-8 h-8 rounded-lg flex items-center justify-center text-blue-600 mb-2">
                                <Building2 size={18} />
                            </div>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{t.adminCompanies}</p>
                            <p className="text-2xl font-black text-slate-800">415</p>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100">
                        <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-4 text-sm">
                            <PieChart size={18} className="text-emerald-600" /> {t.adminSectors}
                        </h3>
                        <div className="space-y-3">
                            {[
                                { label: t.adminGremial, val: 35, color: "bg-emerald-500" }, 
                                { label: t.adminGov, val: 25, color: "bg-amber-500" }, 
                                { label: t.adminPrivate, val: 40, color: "bg-indigo-500" }
                            ].map((s, idx) => (
                                <div key={idx}>
                                    <div className="flex justify-between text-[10px] font-bold text-slate-500 mb-1 uppercase">
                                        <span>{s.label}</span>
                                        <span>{s.val}%</span>
                                    </div>
                                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                        <div className={`${s.color} h-full`} style={{ width: `${s.val}%` }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ) : (
                <div className="space-y-4">
                    <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100">
                        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                            <Bell size={18} className="text-emerald-600" /> {t.adminNotify}
                        </h3>
                        <textarea 
                            className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-emerald-500 mb-4" 
                            placeholder="Mensaje masivo..." 
                            rows="3"
                        ></textarea>
                        <button className="w-full bg-emerald-600 text-white font-bold py-3 rounded-xl text-xs uppercase tracking-widest shadow-lg">
                            Enviar Ahora
                        </button>
                    </div>
                </div>
            )}
            
            {/* Navigates back to the landing view using setView prop  */}
            <button 
                onClick={() => setView('landing')} 
                className="w-full py-4 text-slate-400 font-bold uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 mt-8"
            >
                <LogOut size={14} /> Salir Admin
            </button>
        </div>
    );
};

// Crucial: Export the component as default so App.jsx can import it 
export default AdminView;