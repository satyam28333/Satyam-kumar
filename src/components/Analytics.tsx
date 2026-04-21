import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Leaf, Recycle, Wind, Droplets } from 'lucide-react';
import { MOCK_WASTE_HISTORY } from '../constants';
import { cn } from '../lib/utils';

const PIE_DATA = [
  { name: 'Paper/Plastic', value: 450, color: '#10b981' },
  { name: 'Organic', value: 300, color: '#3b82f6' },
  { name: 'Metals', value: 120, color: '#f59e0b' },
  { name: 'Glass', value: 80, color: '#6366f1' },
];

export default function Analytics() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Environmental Impact</h1>
          <p className="text-xs text-gray-400 mt-1 uppercase font-bold tracking-widest leading-none">Sustainability Metrics • District Goals</p>
        </div>
        <div className="flex bg-white p-1 rounded-xl border border-gray-200 shadow-sm">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold shadow-lg shadow-blue-600/20">Monthly</button>
          <button className="px-4 py-2 text-gray-500 hover:text-gray-900 text-xs font-bold">Yearly</button>
        </div>
      </div>

      {/* Sustainable Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ImpactMetric icon={Leaf} label="Trees Saved" value="124" detail="Approx. 2.4 tons paper" color="text-emerald-600" bg="bg-emerald-50" />
        <ImpactMetric icon={Wind} label="CO2 Reduced" value="8.2t" detail="~1.2k less cars" color="text-blue-600" bg="bg-blue-50" />
        <ImpactMetric icon={Droplets} label="Water Conserved" value="45k L" detail="Industrial recycle" color="text-indigo-600" bg="bg-indigo-50" />
        <ImpactMetric icon={Recycle} label="Diversion Rate" value="68%" detail="+4% vs last month" color="text-amber-600" bg="bg-amber-50" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm transition-all hover:scale-[1.01]">
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-tight mb-8">Composition Analysis</h3>
          <div className="h-[300px] w-full flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={PIE_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {PIE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="middle" align="right" layout="vertical" iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm transition-all hover:scale-[1.01]">
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-tight mb-8">Waste Efficiency</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_WASTE_HISTORY}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="timestamp" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 600 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 600 }} />
                <Tooltip cursor={{ fill: '#f9fafb' }} />
                <Bar dataKey="dry" name="Recyclable" fill="#2563eb" radius={[4, 4, 0, 0]} />
                <Bar dataKey="wet" name="Organic" fill="#e5e7eb" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImpactMetric({ icon: Icon, label, value, detail, color, bg }: any) {
  return (
    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden group">
      <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110", color, bg)}>
        <Icon size={20} />
      </div>
      <p className="text-4xl font-black text-gray-900 tracking-tighter leading-none">{value}</p>
      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-2">{label}</p>
      <p className="text-[10px] text-gray-400 mt-2 font-medium">{detail}</p>
      <div className={cn("absolute -bottom-4 -right-4 w-16 h-16 opacity-5 transition-transform group-hover:scale-150 rotate-12", color)}>
        <Icon size={64} />
      </div>
    </div>
  );
}
