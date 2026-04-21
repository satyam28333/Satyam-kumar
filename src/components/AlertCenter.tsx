import React from 'react';
import { ShieldAlert, CheckCircle2, Clock, MapPin, Filter, MoreHorizontal, AlertTriangle, Battery, WifiOff, Fingerprint } from 'lucide-react';
import { MOCK_ALERTS } from '../constants';
import { cn } from '../lib/utils';

export default function AlertCenter() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">System Alerts</h1>
          <p className="text-xs text-gray-400 mt-1 uppercase font-bold tracking-widest leading-none">Maintenance Engine • Sector Status</p>
        </div>
        
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-xs font-bold text-gray-600 flex items-center gap-2 hover:bg-gray-50 transition-all uppercase tracking-widest shadow-sm">
            <Filter size={14} /> Refine
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all uppercase tracking-widest">
            <CheckCircle2 size={14} /> Resolve All
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {MOCK_ALERTS.map((alert) => (
          <div key={alert.id} className={cn(
            "bg-white rounded-2xl border border-gray-100 p-6 flex flex-col justify-between gap-4 transition-all hover:translate-y-[-2px] hover:shadow-lg",
            alert.severity === 'high' ? "border-t-4 border-t-red-500" : "border-t-4 border-t-amber-500"
          )}>
            <div className="space-y-3">
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center",
                alert.severity === 'high' ? "bg-red-50 text-red-600" : "bg-amber-50 text-amber-600"
              )}>
                {alert.type === 'full' && <ShieldAlert size={20} />}
                {alert.type === 'battery_low' && <Battery size={20} />}
                {alert.type === 'offline' && <WifiOff size={20} />}
                {alert.type === 'weight_exceeded' && <AlertTriangle size={20} />}
              </div>
              
              <div>
                <h3 className="font-bold text-gray-900 capitalize text-sm tracking-tight">{alert.type.replace('_', ' ')}</h3>
                <p className="text-[10px] text-gray-400 font-bold uppercase mt-1 tracking-widest">{alert.binName}</p>
              </div>

              <div className="flex items-center gap-2 text-[10px] text-gray-400 font-medium">
                <Clock size={12} />
                <span>Triggered: {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-50">
               <span className="text-[9px] font-black text-gray-300 uppercase tracking-widest">{alert.id}</span>
               <button className="text-xs font-black text-blue-600 hover:underline px-2 py-1 rounded-lg hover:bg-blue-50 transition-colors uppercase tracking-widest">RESOLVE →</button>
            </div>
          </div>
        ))}
        
        {/* Placeholder Bento Card */}
        <div className="bg-gray-100 rounded-2xl border border-dashed border-gray-300 flex flex-col items-center justify-center p-6 text-gray-400 text-center gap-2">
             <ShieldAlert size={24} className="opacity-40" />
             <p className="text-[10px] font-bold uppercase tracking-widest">No more alerts</p>
        </div>
      </div>

      <div className="bg-gray-900 rounded-3xl p-8 relative overflow-hidden text-white shadow-xl shadow-gray-900/10">
         <div className="relative z-10 max-w-2xl">
            <h2 className="text-xl font-bold mb-2 tracking-tight uppercase italic">Emergency Protocol Alpha</h2>
            <p className="text-gray-400 text-xs leading-relaxed mb-6">Automated notification system is active. In case of city-wide offline events, manual dispatch will be triggered for all nodes with capacity {'>'} 60%.</p>
            <div className="flex items-center gap-4">
               <div className="h-1 w-24 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-4/5 bg-blue-500" />
               </div>
               <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">System Fidelity 94%</span>
            </div>
         </div>
         <ShieldAlert size={160} className="absolute -right-12 -bottom-12 text-white opacity-[0.03] rotate-12" />
      </div>
    </div>
  );
}
