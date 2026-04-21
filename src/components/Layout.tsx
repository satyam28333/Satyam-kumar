import React, { useState } from 'react';
import { Menu, X, LayoutDashboard, Map as MapIcon, BarChart3, Bell, Settings, Trash2, ShieldAlert, FileBarChart, MessageSquare, History, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Layout({ children, activeTab, setActiveTab }: LayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const navItems = [
    { id: 'dashboard', label: 'Overwatch', icon: LayoutDashboard },
    { id: 'map', label: 'Network Map', icon: MapIcon },
    { id: 'analytics', label: 'Sustainability', icon: BarChart3 },
    { id: 'reports', label: 'Data Archive', icon: FileBarChart },
    { id: 'bins', label: 'Node Control', icon: Trash2 },
    { id: 'feedback', label: 'Public Area', icon: MessageSquare },
    { id: 'alerts', label: 'Alert Engine', icon: ShieldAlert },
    { id: 'settings', label: 'Protocols', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-[#f3f4f6] text-[#111827] font-sans">
      {/* Sidebar - Bento Style */}
      <motion.aside
        initial={false}
        animate={{ width: isSidebarOpen ? 260 : 80 }}
        className="h-full bg-white border-r border-[#e5e7eb] flex flex-col z-50 relative"
      >
        <div className="p-6 flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-xl flex items-center justify-center shadow-sm shrink-0">
            <Trash2 className="text-white w-6 h-6" />
          </div>
          {isSidebarOpen && (
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-bold text-lg tracking-tight text-gray-900"
            >
              MetroSmart
            </motion.span>
          )}
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group relative",
                  isActive 
                    ? "bg-gray-100 text-blue-600 font-semibold" 
                    : "hover:bg-gray-50 text-gray-500 hover:text-gray-900"
                )}
              >
                <Icon className={cn("w-5 h-5 shrink-0", isActive ? "text-blue-600" : "group-hover:scale-105 transition-transform")} />
                {isSidebarOpen && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-sm"
                  >
                    {item.label}
                  </motion.span>
                )}
              </button>
            );
          })}
        </nav>

        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-4 border-t border-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
        >
          {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-20 bg-white border-b border-[#e5e7eb] flex items-center justify-between px-8 z-10 shrink-0">
          <div className="flex items-center gap-4">
            <div>
              <h1 className="text-lg font-bold text-gray-900 leading-tight">MetroSmart Dashboard</h1>
              <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest leading-none mt-1">Municipal Network • Real-time Monitoring</p>
            </div>
            <div className="h-8 w-px bg-gray-100 mx-2" />
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-xs font-semibold text-green-600">All Nodes Online (142)</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="bg-gray-50 px-4 py-2 rounded-full border border-gray-200 flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              <span className="text-xs font-medium text-gray-600">Live Update: {new Date().toLocaleTimeString([], { hour12: false })}</span>
            </div>
            
            <div className="flex items-center gap-3 border-l border-gray-100 pl-6">
              <div className="text-right">
                <p className="text-xs font-bold text-gray-900">Admin Staff</p>
                <p className="text-[10px] text-gray-400">HQ • Sector 4B</p>
              </div>
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold shadow-sm">
                AS
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
