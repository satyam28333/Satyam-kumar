import React from 'react';
import { Search, Plus, MoreVertical, Filter, Download } from 'lucide-react';
import { INITIAL_BINS } from '../constants';
import { cn } from '../lib/utils';

export default function BinManagement() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Manage Network</h1>
          <p className="text-xs text-gray-400 mt-1 uppercase font-bold tracking-widest leading-none">Node Configuration • Deployment Grid</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all uppercase tracking-widest text-xs">
          <Plus size={18} />
          <span>Add Node</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Search nodes..." 
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="px-4 py-2 border border-gray-200 rounded-xl text-[10px] font-black text-gray-600 flex items-center gap-2 hover:bg-gray-50 uppercase tracking-widest"><Filter size={12} /> Filter</button>
            <button className="px-4 py-2 border border-gray-200 rounded-xl text-[10px] font-black text-gray-600 flex items-center gap-2 hover:bg-gray-50 uppercase tracking-widest"><Download size={12} /> Export</button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/30 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">
                <th className="px-6 py-4">Identity</th>
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4">Current Fill</th>
                <th className="px-6 py-4">Metrics</th>
                <th className="px-6 py-4">Connectivity</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {INITIAL_BINS.map((bin) => (
                <tr key={bin.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-6 py-5">
                    <div>
                      <p className="font-bold text-gray-900 text-sm tracking-tight">{bin.id}</p>
                      <p className="text-[9px] text-blue-600 font-black bg-blue-50 px-1.5 py-0.5 rounded inline-block mt-1 uppercase tracking-widest">{bin.name}</p>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <p className="text-xs font-semibold text-gray-700">{bin.location.address}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5 font-medium">{bin.location.lat.toFixed(2)}°N / {bin.location.lng.toFixed(2)}°W</p>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-1.5 w-20 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className={cn("h-full rounded-full transition-all duration-500", 
                            bin.fillLevel > 80 ? "bg-red-500" : bin.fillLevel > 50 ? "bg-amber-400" : "bg-blue-600"
                          )}
                          style={{ width: `${bin.fillLevel}%` }}
                        />
                      </div>
                      <span className="text-xs font-black text-gray-900">{bin.fillLevel}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest">
                        <div className="flex flex-col">
                            <span className="text-blue-600">DRY: {bin.dryWasteCount}</span>
                            <span className="text-gray-400 mt-1">WET: {bin.wetWasteCount}</span>
                        </div>
                        <div className="h-6 w-px bg-gray-100" />
                        <span className="text-gray-900">{bin.weight}KG</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-1.5">
                       <div className={cn("w-1.5 h-1.5 rounded-full", bin.status === 'offline' ? "bg-red-400" : "bg-green-400 animate-pulse")} />
                       <span className={cn(
                         "text-[10px] font-black uppercase tracking-widest",
                         bin.status === 'offline' ? "text-red-500" : "text-green-600"
                       )}>
                         {bin.status.replace('_', ' ')}
                       </span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="p-2 text-gray-400 hover:text-gray-900 hover:bg-white rounded-lg transition-all">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 bg-white border-t border-gray-100 flex items-center justify-between text-[10px] text-gray-400 font-bold uppercase tracking-widest">
             <p>Showing 6 of 142 Active Nodes</p>
             <div className="flex items-center gap-2">
                 <button className="px-3 py-1 border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50" disabled>Prev</button>
                 <button className="px-3 py-1 bg-gray-900 text-white rounded-lg">1</button>
                 <button className="px-3 py-1 border border-gray-200 rounded-lg hover:bg-gray-50">2</button>
                 <button className="px-3 py-1 border border-gray-200 rounded-lg hover:bg-gray-50">Next</button>
             </div>
        </div>
      </div>
    </div>
  );
}
