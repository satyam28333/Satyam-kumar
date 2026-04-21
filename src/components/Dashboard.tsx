import React from 'react';
import { Trash2, TrendingUp, AlertCircle, Weight, Thermometer, Battery, Globe, ArrowUpRight, ArrowDownRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'motion/react';
import { Bin, WasteRecord, Alert } from '../types';
import { INITIAL_BINS, MOCK_ALERTS, MOCK_WASTE_HISTORY } from '../constants';
import { cn } from '../lib/utils';

export default function Dashboard() {
  const needsCollection = INITIAL_BINS.filter(b => b.status === 'needs_collection').length;
  const totalWeight = INITIAL_BINS.reduce((acc, current) => acc + current.weight, 0);
  const avgFill = (INITIAL_BINS.reduce((acc, current) => acc + current.fillLevel, 0) / INITIAL_BINS.length).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">District Overview</h1>
          <p className="text-xs text-gray-400 mt-1 uppercase font-bold tracking-widest">Metro Area • Live Intelligence Feed</p>
        </div>
      </div>

      {/* Bento Grid Structure */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <StatCard 
          title="Today's Total Waste" 
          value={`${totalWeight.toFixed(1)}`} 
          unit="Kg"
          subValue="↓ 4.3% from yesterday"
          icon={Weight}
          color="blue"
        />
        <StatCard 
          title="Collection Progress" 
          value="98" 
          unit="%"
          subValue="22/24 nodes serviced"
          progress={98}
          icon={CheckCircle2}
          color="emerald"
        />
        <StatCard 
          title="Avg. Fill Capacity" 
          value={`${avgFill}`} 
          unit="%"
          subValue="High active zones detected"
          icon={Trash2}
          color="amber"
          trend="up"
        />
        <StatCard 
          title="Active Alerts" 
          value={needsCollection.toString()} 
          unit="Bins"
          subValue="Collection required soon"
          icon={ShieldAlert}
          color="red"
          pulse
        />
        
        {/* Large Analytics / Map Card */}
        <div className="col-span-1 md:col-span-2 lg:col-span-3 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col min-h-[400px]">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-tight">Waste Generation Trend</h3>
              <p className="text-[10px] text-gray-400 font-medium">Hourly data analytics across district sectors</p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider">
                <div className="w-2 h-2 bg-blue-600 rounded-full" />
                <span>Dry</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider">
                <div className="w-2 h-2 bg-gray-200 rounded-full" />
                <span>Wet</span>
              </div>
            </div>
          </div>
          
          <div className="flex-1 w-full min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_WASTE_HISTORY}>
                <defs>
                  <linearGradient id="colorDry" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis 
                  dataKey="timestamp" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 600, fill: '#9CA3AF' }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 600, fill: '#9CA3AF' }} 
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontSize: '12px' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="dry" 
                  stroke="#2563eb" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorDry)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="wet" 
                  stroke="#e5e7eb" 
                  strokeWidth={2}
                  fill="transparent" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Critical Alerts Side Bento */}
        <div className="col-span-1 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-tight">Critical Events</h3>
            <span className="bg-red-50 text-red-600 px-2 py-0.5 rounded-lg text-[10px] font-black">{MOCK_ALERTS.length} Pending</span>
          </div>
          
          <div className="space-y-3 flex-1">
            {MOCK_ALERTS.map((alert) => (
              <div key={alert.id} className={cn(
                "p-3 rounded-xl border-l-4 transition-all hover:translate-x-1 cursor-pointer",
                alert.severity === 'high' ? "bg-red-50 border-red-500" : "bg-amber-50 border-amber-500"
              )}>
                <p className={cn(
                  "text-xs font-bold leading-none",
                  alert.severity === 'high' ? "text-red-900" : "text-amber-900"
                )}>
                  {alert.id}: {alert.type.replace('_', ' ')}
                </p>
                <p className="text-[10px] text-gray-500 mt-1 uppercase font-semibold">{alert.binName}</p>
              </div>
            ))}
          </div>
          
          <button className="w-full mt-6 py-3 bg-gray-900 text-white rounded-xl text-xs font-bold hover:bg-black transition-all">
            Open Protocol Center
          </button>
        </div>

        {/* Bottom Bento Row */}
        <div className="col-span-1 md:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-tight mb-4">Live Activity</h3>
          <div className="space-y-4">
            {INITIAL_BINS.slice(0, 3).map(bin => (
              <div key={bin.id} className="flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                    <Trash2 size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900">{bin.name}</p>
                    <p className="text-[10px] text-gray-400">{bin.id} • Refreshed 2m ago</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-black text-gray-900">{bin.fillLevel}%</p>
                  <div className="w-16 h-1 bg-gray-100 rounded-full overflow-hidden mt-1 mx-auto">
                    <div className="h-full bg-blue-500" style={{ width: `${bin.fillLevel}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-1 md:col-span-2 bg-blue-600 text-white p-6 rounded-2xl border-none shadow-lg shadow-blue-600/20 relative overflow-hidden group">
          <div className="relative z-10 flex items-center justify-between h-full">
            <div className="space-y-1">
              <p className="text-[10px] text-blue-200 uppercase font-black tracking-widest">En Route</p>
              <h4 className="text-lg font-black tracking-tight">Vehicle #TR-922 Dispatched</h4>
              <p className="text-xs text-blue-100">ETA to Central Park: 4 mins • Load: 12%</p>
            </div>
            <button className="bg-white text-blue-600 px-4 py-2 rounded-xl text-xs font-black shadow-sm shrink-0 whitespace-nowrap hover:scale-105 transition-transform">
              Optimize Routes
            </button>
          </div>
          <motion.div 
            animate={{ x: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="absolute -right-8 -bottom-8 opacity-10"
          >
            <TrendingUp size={160} />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, unit, subValue, icon: Icon, progress, trend, color, pulse }: any) {
  const colors: any = {
    red: "text-red-600",
    emerald: "text-emerald-600",
    blue: "text-blue-600",
    amber: "text-amber-600"
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm transition-all hover:translate-y-[-2px] group">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-tight">{title}</h4>
        <div className={cn("p-2 rounded-lg bg-gray-50", colors[color])}>
          <Icon size={18} className={cn(pulse && "animate-pulse")} />
        </div>
      </div>
      
      <div className="flex items-baseline gap-2">
        <span className="text-4xl font-black text-gray-900 tracking-tighter">{value}</span>
        {unit && <span className="text-lg text-gray-300 font-bold">{unit}</span>}
      </div>

      {progress !== undefined ? (
        <div className="w-full bg-gray-100 h-2 mt-4 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-600 rounded-full" 
            style={{ width: `${progress}%` }} 
          />
        </div>
      ) : (
        <div className="mt-4 flex items-center gap-1">
          {trend === 'up' ? <ArrowUpRight size={14} className="text-amber-500" /> : <ArrowDownRight size={14} className="text-emerald-500" />}
          <p className={cn(
            "text-xs font-bold",
            trend === 'up' ? "text-amber-600" : "text-emerald-600"
          )}>{subValue}</p>
        </div>
      )}
    </div>
  );
}
