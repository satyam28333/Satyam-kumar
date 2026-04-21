import React, { useState } from 'react';
import { Bin } from '../types';
import { INITIAL_BINS } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, MapPin, Maximize2, Layers, Filter, Compass, Thermometer, Battery } from 'lucide-react';
import { cn } from '../lib/utils';

export default function BinMap() {
  const [selectedBin, setSelectedBin] = useState<Bin | null>(null);
  const [viewMode, setViewMode] = useState<'standard' | 'heat'>('standard');

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight text-emerald-900">District Grid</h1>
          <p className="text-gray-500 mt-1 uppercase text-[10px] font-bold tracking-widest bg-emerald-50 px-2 py-1 rounded inline-block">Section: North Central Metropolitan</p>
        </div>
        
        <div className="flex gap-2">
          <div className="flex bg-white p-1 rounded-xl border border-gray-200">
            <button 
              onClick={() => setViewMode('standard')}
              className={cn("px-4 py-2 rounded-lg text-xs font-bold transition-all", viewMode === 'standard' ? "bg-emerald-600 text-white shadow-lg" : "text-gray-500 hover:text-gray-800")}
            >
              Standard
            </button>
            <button 
              onClick={() => setViewMode('heat')}
              className={cn("px-4 py-2 rounded-lg text-xs font-bold transition-all", viewMode === 'heat' ? "bg-emerald-600 text-white shadow-lg" : "text-gray-500 hover:text-gray-800")}
            >
              Heat Map
            </button>
          </div>
          <button className="bg-white p-2 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50"><Filter size={20} /></button>
          <button className="bg-white p-2 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50"><Layers size={20} /></button>
        </div>
      </div>

      <div className="flex-1 min-h-[600px] bg-white rounded-3xl border border-gray-100 shadow-xl relative overflow-hidden flex">
        {/* Map Visualization Area */}
        <div className="flex-1 relative bg-[#F1F3F4] overflow-hidden group">
          {/* Subtle Grid Pattern */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
            style={{ backgroundImage: 'radial-gradient(#10b981 1px, transparent 1px)', backgroundSize: '24px 24px' }} 
          />
          
          {/* Mock Map Streets & Park */}
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
            <rect x="10%" y="10%" width="20%" height="40%" fill="#E8F5E9" rx="12" /> {/* Park */}
            <path d="M0 100 L1000 100 M0 500 L1000 500 M300 0 L300 1000 M700 0 L700 1000" stroke="#FFFFFF" strokeWidth="20" />
          </svg>

          {/* Compass & Zoom Controls */}
          <div className="absolute bottom-6 right-6 flex flex-col gap-2">
            <button className="bg-white p-2 rounded-lg shadow-lg border border-gray-100 text-gray-400 hover:text-emerald-600 transition-colors"><Compass size={20} /></button>
            <div className="flex flex-col bg-white rounded-lg shadow-lg border border-gray-100">
               <button className="p-2 border-b border-gray-100 font-bold">+</button>
               <button className="p-2 font-bold">-</button>
            </div>
            <button className="bg-white p-2 rounded-lg shadow-lg border border-gray-100 text-gray-400"><Maximize2 size={20} /></button>
          </div>

          <div className="absolute bottom-6 left-6 text-xs font-bold text-gray-400 bg-white/50 backdrop-blur px-3 py-1.5 rounded-full border border-white/50">
            LAT: 40.7850 N | LNG: -73.9682 W
          </div>

          {/* Bin Nodes */}
          {INITIAL_BINS.map((bin, idx) => {
            // Simulated positions based on id
            const x = 15 + (idx * 15);
            const y = 20 + (idx % 2 ? 10 : 40) + Math.sin(idx) * 10;
            const isCritical = bin.fillLevel > 80;

            return (
              <motion.button
                key={bin.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.2, zIndex: 10 }}
                onClick={() => setSelectedBin(bin)}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group/node"
                style={{ top: `${y}%`, left: `${x}%` }}
              >
                {/* Connection Lines (Simulated network) */}
                {idx > 0 && (
                  <div className="absolute w-[100px] h-[1px] bg-emerald-500/10 origin-left -z-10" 
                    style={{ transform: `rotate(${idx * 45}deg)` }} 
                  />
                )}

                {/* The Pin */}
                <div className="relative">
                  <div className={cn(
                    "w-10 h-10 rounded-full border-4 border-white shadow-xl flex items-center justify-center transition-all duration-300",
                    isCritical ? "bg-red-500 text-white" : "bg-emerald-500 text-white",
                    viewMode === 'heat' && "opacity-80 scale-150 blur-sm brightness-125"
                  )}>
                    <Trash2 size={16} />
                  </div>
                  
                  {/* Status Indicator */}
                  {isCritical && (
                    <motion.div 
                      animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0.2, 0.6] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="absolute inset-0 bg-red-400 rounded-full -z-10"
                    />
                  )}

                  {/* Tooltip on Hover */}
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover/node:opacity-100 transition-opacity whitespace-nowrap font-bold">
                    {bin.name} ({bin.fillLevel}%)
                  </div>
                </div>
              </motion.button>
            )
          })}
        </div>

        {/* Info Panel */}
        <AnimatePresence>
          {selectedBin && (
            <motion.div
              initial={{ x: 400 }}
              animate={{ x: 0 }}
              exit={{ x: 400 }}
              className="w-96 border-l border-gray-100 p-8 space-y-8 bg-white z-20 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <button onClick={() => setSelectedBin(null)} className="text-gray-400 hover:text-gray-900"><X size={24} /></button>
                <span className={cn(
                  "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                  selectedBin.status === 'active' ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
                )}>
                  {selectedBin.status.replace('_', ' ')}
                </span>
              </div>

              <div>
                <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-4 border border-gray-100">
                  <Trash2 className={cn("w-8 h-8", selectedBin.fillLevel > 80 ? "text-red-500" : "text-emerald-500")} />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">{selectedBin.name}</h2>
                <div className="flex items-center gap-1.5 text-gray-400 mt-1 text-sm">
                  <MapPin size={14} />
                  <span>{selectedBin.location.address}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Fill Level</p>
                  <p className="text-xl font-bold text-gray-900">{selectedBin.fillLevel}%</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Weight</p>
                  <p className="text-xl font-bold text-gray-900">{selectedBin.weight} kg</p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Internal Metrics</h3>
                <div className="space-y-3">
                  <MetricRow icon={Thermometer} label="Dry Waste Count" value={selectedBin.dryWasteCount} label2="Wet Waste Count" value2={selectedBin.wetWasteCount} />
                  <div className="h-px bg-gray-50" />
                  <MetricRow icon={Battery} label="Battery Info" value={`${selectedBin.batteryLevel}%`} label2="Signal Level" value2="94%" />
                </div>
              </div>

              {/* Citizen Reporting Section */}
              <div className="pt-6 border-t border-gray-100 flex flex-col gap-4">
                <h3 className="text-xs font-black text-blue-600 uppercase tracking-widest">Citizen Report System</h3>
                <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 space-y-3">
                  <p className="text-[10px] text-blue-800 font-medium leading-relaxed">Spotted an issue? Let the municipal corporation know immediately.</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button className="bg-white border border-blue-100 py-1 px-2 rounded-lg text-[9px] font-black text-blue-600 uppercase hover:bg-blue-600 hover:text-white transition-colors">Overflow</button>
                    <button className="bg-white border border-blue-100 py-1 px-2 rounded-lg text-[9px] font-black text-blue-600 uppercase hover:bg-blue-600 hover:text-white transition-colors">Damage</button>
                    <button className="bg-white border border-blue-100 py-1 px-2 rounded-lg text-[9px] font-black text-blue-600 uppercase hover:bg-blue-600 hover:text-white transition-colors">Odour</button>
                    <button className="bg-white border border-blue-100 py-1 px-2 rounded-lg text-[9px] font-black text-blue-600 uppercase hover:bg-blue-600 hover:text-white transition-colors">Cleaning</button>
                  </div>
                  <textarea 
                    placeholder="Describe the issue..."
                    className="w-full bg-white border border-blue-100 rounded-xl p-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    rows={2}
                  />
                  <button className="w-full py-2 bg-blue-600 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-sm hover:bg-blue-700 transition-all">Submit Report</button>
                </div>
              </div>

              <div className="pt-4">
                <button className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 transition-all active:scale-95">
                  Request Immediate Collection
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function MetricRow({ icon: Icon, label, value, label2, value2 }: any) {
  return (
    <div className="flex items-center justify-between text-sm">
      <div className="flex items-center gap-3">
        <Icon size={16} className="text-gray-400" />
        <div>
          <p className="text-gray-900 font-bold leading-none">{value}</p>
          <p className="text-[10px] text-gray-400 uppercase mt-0.5">{label}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-gray-900 font-bold leading-none">{value2}</p>
        <p className="text-[10px] text-gray-400 uppercase mt-0.5">{label2}</p>
      </div>
    </div>
  );
}

function X({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  );
}
