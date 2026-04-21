import React, { useState } from 'react';
import { Bell, Mail, Smartphone, Save, ShieldCheck, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { NotificationConfig } from '../types';

export default function NotificationSettings() {
  const [config, setConfig] = useState<NotificationConfig>({
    email: 'ops-team@cleancity.gov',
    sms: '+1 (555) 342-9011',
    fillThreshold: 80
  });

  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight leading-none">Alert Ecosystem</h1>
        <p className="text-xs text-gray-400 mt-2 uppercase font-black tracking-widest leading-none">Dispatch Logic • Automated Protocols</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-tight flex items-center gap-2">
               <Bell size={18} className="text-blue-600" />
               Threshold Configuration
            </h3>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                   <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Fill Trigger</label>
                   <span className="text-xs font-black text-blue-600">{config.fillThreshold}%</span>
                </div>
                <input 
                  type="range" 
                  min="50" 
                  max="95" 
                  value={config.fillThreshold}
                  onChange={(e) => setConfig({...config, fillThreshold: parseInt(e.target.value)})}
                  className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <p className="text-[10px] text-gray-400 mt-2">Notifications will trigger when any node crosses this threshold or if combined dry/wet weight suggests imminent overflow.</p>
              </div>

              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex gap-3">
                 <AlertCircle size={18} className="text-amber-600 shrink-0" />
                 <p className="text-[10px] text-amber-800 leading-relaxed font-bold uppercase tracking-wide">
                   Secondary Trigger: Intelligence engine currently monitors "Waste Balance" ratio. Shifts in standard deviations will trigger preemptive collection.
                 </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-tight flex items-center gap-2">
               <Save size={18} className="text-blue-600" />
               Contact Endpoints
            </h3>
            
            <div className="space-y-4">
              <div>
                 <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Dispatch Email</label>
                 <div className="flex items-center gap-3 bg-gray-50 border border-gray-100 rounded-xl px-4 py-2">
                    <Mail size={16} className="text-gray-400" />
                    <input 
                      type="email" 
                      value={config.email}
                      onChange={(e) => setConfig({...config, email: e.target.value})}
                      className="bg-transparent text-xs font-bold w-full focus:outline-none"
                    />
                 </div>
              </div>
              <div>
                 <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">SMS Direct Link</label>
                 <div className="flex items-center gap-3 bg-gray-50 border border-gray-100 rounded-xl px-4 py-2">
                    <Smartphone size={16} className="text-gray-400" />
                    <input 
                      type="text" 
                      value={config.sms}
                      onChange={(e) => setConfig({...config, sms: e.target.value})}
                      className="bg-transparent text-xs font-bold w-full focus:outline-none"
                    />
                 </div>
              </div>
            </div>

            <button 
              onClick={handleSave}
              className={cn(
                "w-full py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-lg",
                isSaved ? "bg-green-600 text-white shadow-green-600/20" : "bg-gray-900 text-white shadow-gray-900/20 hover:bg-black"
              )}
            >
              {isSaved ? "Configuration Locked" : "Submit Global Config"}
            </button>
          </div>
        </div>

        <div className="bg-blue-600 p-8 rounded-[2rem] text-white space-y-8 relative overflow-hidden shadow-2xl shadow-blue-600/20">
           <div className="relative z-10">
              <ShieldCheck size={48} className="mb-6 opacity-80" />
              <h2 className="text-2xl font-black italic uppercase italic tracking-tighter leading-none mb-4">Fail-Safe<br />Redundancy</h2>
              <p className="text-blue-100 text-xs leading-relaxed font-bold uppercase tracking-widest opacity-80">
                Cleanup crews receive automated manifests every 4 hours regardless of threshold status to ensure district-wide sanitation integrity.
              </p>
           </div>
           
           <div className="relative z-10 pt-8 border-t border-white/10 grid grid-cols-2 gap-4">
              <div>
                 <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Avg. Response</p>
                 <p className="text-2xl font-black">1.4h</p>
              </div>
              <div>
                 <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Fidelity Score</p>
                 <p className="text-2xl font-black">0.99</p>
              </div>
           </div>

           <Bell size={240} className="absolute -right-20 -bottom-20 text-white opacity-10 rotate-12" />
        </div>
      </div>
    </div>
  );
}
