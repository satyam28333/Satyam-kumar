import React, { useState } from 'react';
import { Calendar, Download, FileText, Filter, TrendingUp, BarChart as BarChartIcon } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, BarChart, Bar } from 'recharts';
import { MOCK_WASTE_HISTORY, INITIAL_BINS } from '../constants';
import { cn } from '../lib/utils';

export default function Reports() {
  const [dateRange, setDateRange] = useState({ start: '2026-04-01', end: '2026-04-21' });
  const [reportType, setReportType] = useState<'network' | 'individual'>('network');
  const [selectedBinId, setSelectedBinId] = useState(INITIAL_BINS[0].id);

  const generateCSV = () => {
    const headers = ['Timestamp', 'Dry Waste (kg)', 'Wet Waste (kg)', 'Total'];
    const rows = MOCK_WASTE_HISTORY.map(record => [
      record.timestamp,
      record.dry,
      record.wet,
      record.dry + record.wet
    ]);
    
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `CleanCity_Report_${dateRange.start}_to_${dateRange.end}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight leading-none">Historical Analytics</h1>
          <p className="text-xs text-gray-400 mt-2 uppercase font-black tracking-widest leading-none">Data Archive • Multi-node Performance</p>
        </div>
        <div className="flex gap-2">
            <button 
              onClick={generateCSV}
              className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-black flex items-center gap-2 shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all uppercase tracking-widest"
            >
              <Download size={14} /> Export CSV
            </button>
            <button className="px-4 py-2 bg-white border border-gray-200 text-gray-900 rounded-xl text-xs font-black flex items-center gap-2 hover:bg-gray-50 transition-all uppercase tracking-widest shadow-sm">
              <FileText size={14} /> PDF Report
            </button>
        </div>
      </div>

      {/* Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <Calendar size={20} className="text-blue-600 shrink-0" />
          <div className="flex-1 grid grid-cols-2 gap-2">
            <div>
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Start Date</p>
              <input type="date" value={dateRange.start} onChange={e => setDateRange({...dateRange, start: e.target.value})} className="text-xs font-bold w-full focus:outline-none" />
            </div>
            <div>
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">End Date</p>
              <input type="date" value={dateRange.end} onChange={e => setDateRange({...dateRange, end: e.target.value})} className="text-xs font-bold w-full focus:outline-none" />
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <Filter size={20} className="text-blue-600 shrink-0" />
          <div className="flex-1">
             <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Report Scope</p>
             <select 
               value={reportType} 
               onChange={(e: any) => setReportType(e.target.value)}
               className="text-xs font-bold w-full bg-transparent focus:outline-none cursor-pointer"
             >
               <option value="network">Entire City Network</option>
               <option value="individual">Individual Dustbin</option>
             </select>
          </div>
        </div>

        {reportType === 'individual' && (
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            <BarChartIcon size={20} className="text-blue-600 shrink-0" />
            <div className="flex-1">
               <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Selected Dustbin</p>
               <select 
                 value={selectedBinId} 
                 onChange={e => setSelectedBinId(e.target.value)}
                 className="text-xs font-bold w-full bg-transparent focus:outline-none cursor-pointer"
               >
                 {INITIAL_BINS.map(bin => (
                   <option key={bin.id} value={bin.id}>{bin.id} - {bin.name}</option>
                 ))}
               </select>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Comparison Chart */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
               <h3 className="text-sm font-bold text-gray-900 uppercase tracking-tight">Fill Level Efficiency Trend</h3>
               <p className="text-[10px] text-gray-400 font-medium tracking-wide">Aggregate performance across the selected date range</p>
            </div>
            <TrendingUp size={24} className="text-blue-600 opacity-20" />
          </div>
          
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_WASTE_HISTORY}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="timestamp" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700, fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700, fill: '#64748b'}} />
                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                <Legend iconType="circle" />
                <Bar dataKey="dry" name="Recyclable Processing" fill="#2563eb" radius={[6, 6, 0, 0]} />
                <Bar dataKey="wet" name="Organic Waste Management" fill="#e2e8f0" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-tight mb-6">Archive Data Explorer</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
               <thead>
                 <tr className="bg-gray-50/50 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">
                   <th className="px-6 py-4">Ref/Time</th>
                   <th className="px-6 py-4">Total Weight (kg)</th>
                   <th className="px-6 py-4">Dry Count</th>
                   <th className="px-6 py-4">Wet Count</th>
                   <th className="px-6 py-4">System Status</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-50">
                 {MOCK_WASTE_HISTORY.map((row, i) => (
                   <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                     <td className="px-6 py-4 text-xs font-bold text-gray-900">{row.timestamp}</td>
                     <td className="px-6 py-4 text-xs font-black text-gray-900">{(row.dry + row.wet).toFixed(1)}</td>
                     <td className="px-6 py-4 text-xs font-medium text-blue-600">{row.dry}</td>
                     <td className="px-6 py-4 text-xs font-medium text-gray-400">{row.wet}</td>
                     <td className="px-6 py-4">
                        <span className="text-[9px] font-black text-green-600 bg-green-50 px-1.5 py-0.5 rounded tracking-widest uppercase">Verified</span>
                     </td>
                   </tr>
                 ))}
               </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
