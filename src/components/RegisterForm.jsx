import React from 'react';
import { 
  User, 
  Building2, 
  Briefcase, 
  Phone, 
  Mail, 
  ArrowRight,
  ShieldCheck 
} from 'lucide-react';


const RegisterForm = ({ t, setView, setUser }) => {
  // Logic for handling the form submission would go here
  return (
    <div className="p-6 space-y-6 animate-in slide-in-from-bottom duration-500">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-black text-slate-800">{t.registerTitle}</h2>
        <p className="text-slate-500 text-sm">{t.completeProfile}</p>
      </div>

      <div className="space-y-4">
        {/* Example Input Group */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 ml-1">
            {t.name}
          </label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all shadow-sm"
              placeholder="Juan Pérez"
            />
          </div>
        </div>

        {/* ... Repeat pattern for Organization (Building2), Role (Briefcase), etc. */}
        
        <button 
          onClick={() => {
            // Mock registration logic
            setUser({ name: "Juan Pérez", role: "Attendee" });
            setView('home');
          }}
          className="w-full bg-emerald-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-emerald-100 flex items-center justify-center gap-2 mt-4"
        >
          {t.finishRegister}
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default RegisterForm;