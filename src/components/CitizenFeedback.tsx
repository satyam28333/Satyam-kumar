import React from 'react';
import { MessageSquare, Calendar, User, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { MOCK_FEEDBACK } from '../constants';
import { cn } from '../lib/utils';

export default function CitizenFeedback() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Citizen Feedback Area</h1>
        <p className="text-xs text-gray-400 mt-1 uppercase font-black tracking-widest leading-none">Public Reports • Community Signals</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {MOCK_FEEDBACK.map((item) => (
          <div key={item.id} className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm flex flex-col gap-6 relative overflow-hidden group hover:shadow-xl hover:shadow-blue-600/5 transition-all">
             <div className="flex items-start justify-between relative z-10">
                <div className="flex gap-4">
                   <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <MessageSquare size={20} />
                   </div>
                   <div>
                      <h3 className="font-bold text-gray-900 tracking-tight">{item.binName}</h3>
                      <p className="text-[10px] font-black text-gray-400 tracking-widest uppercase">ID: {item.binId}</p>
                   </div>
                </div>
                <div className={cn(
                  "px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest",
                  item.status === 'pending' ? "bg-amber-50 text-amber-600" : item.status === 'resolved' ? "bg-green-50 text-green-600" : "bg-gray-50 text-gray-400"
                )}>
                  {item.status}
                </div>
             </div>

             <div className="bg-gray-50/50 p-4 rounded-2xl relative z-10">
                <div className="flex items-center gap-2 mb-2">
                   <span className="text-[9px] font-black text-blue-600 bg-blue-100 px-1.5 py-0.5 rounded uppercase tracking-widest">{item.category}</span>
                   <span className="text-[9px] font-bold text-gray-400">{new Date(item.timestamp).toLocaleString()}</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed italic">"{item.description}"</p>
             </div>

             <div className="flex items-center gap-3 relative z-10 pt-2 border-t border-gray-50">
                {item.status === 'pending' ? (
                  <>
                    <button className="flex-1 py-2 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all flex items-center justify-center gap-2">
                       <CheckCircle2 size={12} /> Resolve
                    </button>
                    <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-50 transition-all">
                       Ignore
                    </button>
                  </>
                ) : (
                  <div className="flex items-center gap-2 text-green-600 text-[10px] font-black uppercase tracking-widest">
                     <CheckCircle2 size={14} /> Completed & Closed
                  </div>
                )}
             </div>

             <MessageSquare size={160} className="absolute -right-12 -bottom-12 text-blue-600 opacity-[0.02] rotate-12 transition-transform group-hover:scale-110" />
          </div>
        ))}

        {/* Empty State / Bento filler */}
        <div className="bg-gray-50 rounded-3xl border border-dashed border-gray-200 p-8 flex flex-col items-center justify-center gap-4 text-center">
            <div className="w-16 h-16 rounded-full bg-white border border-gray-100 flex items-center justify-center text-gray-300">
               <Clock size={32} />
            </div>
            <div>
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Queue Status</p>
               <p className="text-xs text-gray-400 font-medium max-w-[200px]">All other reports are currently in triage. No critical citizen escalations pending.</p>
            </div>
        </div>
      </div>
    </div>
  );
}
