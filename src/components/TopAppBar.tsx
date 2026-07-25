import React from 'react';
import { NavView } from '../types';

interface TopAppBarProps {
  currentView: NavView;
  onNavigate: (view: NavView) => void;
  onOpenCommandPalette: () => void;
  onOpenBootSequence: () => void;
  activeIncidentsCount: number;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({
  currentView,
  onNavigate,
  onOpenCommandPalette,
  onOpenBootSequence,
  activeIncidentsCount
}) => {
  return (
    <header className="bg-[#0d1c2d] text-[#d4e4fa] border-b border-[#273647] flex justify-between items-center w-full px-4 md:px-6 h-16 z-30 shrink-0 sticky top-0">
      <div className="flex items-center gap-6 h-full">
        <div
          onClick={() => onNavigate('dashboard')}
          className="font-mono text-xs md:text-sm font-bold tracking-widest text-[#adc6ff] cursor-pointer flex items-center gap-2 hover:opacity-90"
        >
          <span className="material-symbols-outlined text-lg text-[#3b82f6]">shield</span>
          <span>CRISIS COMMAND</span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex h-full items-center gap-2">
          <button
            onClick={() => onNavigate('dashboard')}
            className={`px-3 py-1.5 text-xs font-mono rounded transition-colors cursor-pointer ${
              currentView === 'dashboard'
                ? 'bg-[#1c2b3c] text-[#adc6ff] font-bold border-b-2 border-[#4d8eff]'
                : 'text-[#c2c6d6] hover:bg-[#1c2b3c] hover:text-[#d4e4fa]'
            }`}
          >
            LIVE FEED
          </button>
          <button
            onClick={() => onNavigate('incidents')}
            className={`px-3 py-1.5 text-xs font-mono rounded transition-colors cursor-pointer flex items-center gap-1.5 ${
              currentView === 'incidents'
                ? 'bg-[#1c2b3c] text-[#adc6ff] font-bold border-b-2 border-[#4d8eff]'
                : 'text-[#c2c6d6] hover:bg-[#1c2b3c] hover:text-[#d4e4fa]'
            }`}
          >
            <span>ACTIVE INCIDENTS</span>
            <span className="bg-[#ffb4ab]/20 text-[#ffb4ab] border border-[#ffb4ab]/30 px-1.5 py-0.2 rounded text-[10px]">
              {activeIncidentsCount}
            </span>
          </button>
          <button
            onClick={() => onNavigate('map')}
            className={`px-3 py-1.5 text-xs font-mono rounded transition-colors cursor-pointer ${
              currentView === 'map'
                ? 'bg-[#1c2b3c] text-[#adc6ff] font-bold border-b-2 border-[#4d8eff]'
                : 'text-[#c2c6d6] hover:bg-[#1c2b3c] hover:text-[#d4e4fa]'
            }`}
          >
            LIVE MAP
          </button>
          <button
            onClick={() => onNavigate('resources')}
            className={`px-3 py-1.5 text-xs font-mono rounded transition-colors cursor-pointer ${
              currentView === 'resources'
                ? 'bg-[#1c2b3c] text-[#adc6ff] font-bold border-b-2 border-[#4d8eff]'
                : 'text-[#c2c6d6] hover:bg-[#1c2b3c] hover:text-[#d4e4fa]'
            }`}
          >
            RESOURCES
          </button>
        </nav>
      </div>

      {/* Right Tools */}
      <div className="flex items-center gap-3">
        {/* Command Palette Trigger Button */}
        <button
          onClick={onOpenCommandPalette}
          className="relative hidden sm:flex items-center bg-[#0a0e17] border border-[#1e293b] hover:border-[#4d8eff] rounded px-3 py-1.5 text-xs text-[#c2c6d6] hover:text-[#d4e4fa] transition-all cursor-pointer group"
          title="Open Command Palette (Cmd+K)"
        >
          <span className="material-symbols-outlined text-sm mr-2 text-[#8c909f] group-hover:text-[#adc6ff]">
            search
          </span>
          <span className="font-mono text-xs">Search or type command...</span>
          <span className="ml-4 font-mono text-[10px] bg-[#273647] border border-[#424754] text-[#adc6ff] px-1.5 py-0.5 rounded">
            ⌘K
          </span>
        </button>

        {/* Re-boot System Button */}
        <button
          onClick={onOpenBootSequence}
          className="text-[#c2c6d6] hover:text-[#4edea3] hover:bg-[#1c2b3c] transition-colors p-2 rounded-md cursor-pointer flex items-center justify-center"
          title="System Boot Terminal"
        >
          <span className="material-symbols-outlined text-xl">terminal</span>
        </button>

        {/* Notifications */}
        <button
          onClick={() => onNavigate('incidents')}
          className="relative text-[#c2c6d6] hover:text-[#adc6ff] hover:bg-[#1c2b3c] transition-colors p-2 rounded-md cursor-pointer flex items-center justify-center"
          title="Alerts & Notifications"
        >
          <span className="material-symbols-outlined text-xl">notifications</span>
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#ef4444] animate-ping"></span>
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#ef4444]"></span>
        </button>

        {/* User profile */}
        <div className="w-8 h-8 rounded-full bg-[#1c2b3c] border border-[#424754] flex items-center justify-center text-[#adc6ff] font-mono text-xs font-bold shadow-inner">
          S7
        </div>
      </div>
    </header>
  );
};
