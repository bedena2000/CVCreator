import React from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Briefcase, 
  GraduationCap, 
  LayoutGrid, 
  Award, 
  Languages, 
  Layers,
  Settings,
  Trash2 // Added for the clear function
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (id: string) => void;
  onClearAll: () => void; // New prop for clearing data
}

const TABS = [
  { id: 'personal', label: 'Identity', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'projects', label: 'Projects', icon: LayoutGrid },
  { id: 'skills', label: 'Skills', icon: Layers },
  { id: 'certifications', label: 'Awards', icon: Award },
  { id: 'languages', label: 'Languages', icon: Languages },
];

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, onClearAll }) => {
  return (
    <aside className="w-64 h-screen sticky top-0 flex flex-col bg-[#0f0f12] border-r border-white/5 p-6">
      {/* Branding / Logo Area */}
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center">
          <Settings size={18} className="text-black" />
        </div>
        <div>
          <h1 className="text-white font-black text-sm tracking-tighter uppercase">CodeType</h1>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">CV Protocol</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <nav className="flex flex-col gap-2 flex-1">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <motion.button
              key={tab.id}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 group ${
                isActive ? 'text-cyan-400' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {/* Sliding Background Pill */}
              {isActive && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl"
                  transition={{ type: "spring", bounce: 0.15, duration: 0.6 }}
                />
              )}

              <Icon size={18} className={`relative z-10 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
              <span className="relative z-10 text-[11px] font-black uppercase tracking-wider">
                {tab.label}
              </span>

              {/* Active Dot */}
              {isActive && (
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="relative z-10 ml-auto w-1 h-1 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.8)]" 
                />
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* Footer & Danger Zone */}
      <div className="mt-auto flex flex-col gap-4">
        {/* Reset Button */}
        <button
          onClick={onClearAll}
          className="flex items-center gap-3 px-4 py-3 rounded-2xl text-red-500/40 hover:text-red-400 hover:bg-red-500/5 transition-all group border border-transparent hover:border-red-500/10"
        >
          <Trash2 size={16} className="group-hover:rotate-12 transition-transform" />
          <span className="text-[10px] font-black uppercase tracking-widest">
            Reset Data
          </span>
        </button>

        <div className="px-4 py-4 bg-white/5 rounded-2xl border border-white/5">
          <p className="text-[9px] text-slate-500 font-bold leading-relaxed uppercase tracking-tight">
            PROTO-V1.0: <br />
            Data persistent in local storage
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;