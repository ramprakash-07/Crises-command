import React from 'react';
import { NavView } from '../types';

interface SidebarProps {
  currentView: NavView;
  onNavigate: (view: NavView) => void;
  onOpenNewIncident: () => void;
  isWarRoom?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onNavigate,
  onOpenNewIncident,
  isWarRoom = false
}) => {
  const navItems: { id: NavView; label: string; icon: string; isFilled?: boolean }[] = [
    { id: 'dashboard', label: 'DASHBOARD', icon: 'dashboard', isFilled: currentView === 'dashboard' },
    { id: 'incidents', label: 'ALERTS', icon: 'emergency_home' },
    { id: 'map', label: 'MAP', icon: 'map', isFilled: currentView === 'map' },
    { id: 'resources', label: 'RESOURCES', icon: 'inventory_2', isFilled: currentView === 'resources' },
    { id: 'analytics', label: 'ANALYTICS', icon: 'insights', isFilled: currentView === 'analytics' },
    { id: 'users', label: 'USERS', icon: 'group' },
    { id: 'settings', label: 'SETTINGS', icon: 'settings' }
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:flex flex-col fixed left-0 top-0 h-full w-20 xl:w-64 bg-[#010f1f] border-r border-[#1c2b3c] py-6 px-4 z-40 transition-all duration-300 ease-in-out shrink-0 ${
          isWarRoom ? 'opacity-30 hover:opacity-100' : ''
        }`}
      >
        {/* Brand / Header */}
        <div className="flex flex-col items-center xl:items-start mb-6 w-full overflow-hidden">
          <div className="w-10 h-10 rounded bg-[#4d8eff] flex items-center justify-center mb-2 shrink-0 shadow-[0_0_12px_rgba(77,142,255,0.4)]">
            <span className="material-symbols-outlined text-[#001a42]" style={{ fontVariationSettings: "'FILL' 1" }}>
              shield
            </span>
          </div>
          <div className="hidden xl:block font-bold text-xl text-[#adc6ff] tracking-tight truncate w-full">
            SECTOR-7
          </div>
          <div className="hidden xl:flex items-center gap-1.5 text-xs font-mono text-[#4edea3] tracking-widest truncate w-full mt-0.5">
            <span className="w-2 h-2 rounded-full bg-[#4edea3] animate-pulse"></span>
            <span>READY</span>
          </div>
        </div>

        {/* CTA - New Incident Button */}
        <button
          onClick={onOpenNewIncident}
          className="mb-6 w-full bg-[#3b82f6] hover:bg-[#2563eb] text-white font-mono text-xs font-bold py-2.5 px-0 xl:px-4 rounded transition-all duration-200 flex justify-center xl:justify-start items-center gap-2 tactical-border shadow-[0_0_12px_rgba(59,130,246,0.3)] active:scale-95 cursor-pointer"
        >
          <span className="material-symbols-outlined shrink-0 text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
            add
          </span>
          <span className="hidden xl:inline uppercase tracking-wider">NEW INCIDENT</span>
        </button>

        {/* Navigation Links */}
        <div className="flex-1 flex flex-col gap-1.5 w-full overflow-y-auto">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-3 p-2.5 xl:px-4 xl:py-3 rounded-lg transition-all duration-150 group cursor-pointer text-left w-full ${
                  isActive
                    ? 'bg-[#4d8eff] text-[#001a42] font-semibold shadow-[0_0_10px_rgba(77,142,255,0.25)]'
                    : 'text-[#c2c6d6] hover:bg-[#1c2b3c] hover:text-[#d4e4fa]'
                }`}
                title={item.label}
              >
                <span
                  className={`material-symbols-outlined text-xl transition-transform group-hover:scale-110 ${
                    isActive ? 'text-[#001a42]' : 'text-[#adc6ff]'
                  }`}
                  style={{ fontVariationSettings: `'FILL' ${isActive || item.isFilled ? 1 : 0}` }}
                >
                  {item.icon}
                </span>
                <span className="hidden xl:inline font-mono text-xs tracking-wider">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Footer Link */}
        <div className="mt-auto pt-4 border-t border-[#1c2b3c] w-full">
          <button
            onClick={() => onNavigate('settings')}
            className="flex items-center gap-3 p-2.5 xl:px-4 text-[#c2c6d6] hover:bg-[#1c2b3c] hover:text-[#d4e4fa] rounded-lg transition-colors group cursor-pointer w-full text-left"
            title="HELP"
          >
            <span className="material-symbols-outlined text-xl group-hover:scale-110 transition-transform text-[#8c909f]">
              help
            </span>
            <span className="hidden xl:inline font-mono text-xs tracking-wider">HELP</span>
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full h-16 bg-[#0d1c2d] border-t border-[#273647] z-50 flex justify-around items-center px-2">
        <button
          onClick={() => onNavigate('incidents')}
          className={`flex flex-col items-center justify-center p-1 cursor-pointer ${
            currentView === 'incidents' ? 'text-[#adc6ff]' : 'text-[#c2c6d6]'
          }`}
        >
          <span className="material-symbols-outlined text-2xl">emergency_home</span>
          <span className="text-[10px] font-mono tracking-wider mt-0.5">ALERTS</span>
        </button>

        <button
          onClick={() => onNavigate('dashboard')}
          className={`flex flex-col items-center justify-center p-1 rounded-lg w-16 h-12 cursor-pointer ${
            currentView === 'dashboard'
              ? 'bg-[#4d8eff] text-[#001a42] font-bold'
              : 'text-[#c2c6d6] hover:bg-[#1c2b3c]'
          }`}
        >
          <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            dashboard
          </span>
          <span className="text-[10px] font-mono tracking-wider">DASH</span>
        </button>

        <button
          onClick={() => onNavigate('map')}
          className={`flex flex-col items-center justify-center p-1 cursor-pointer ${
            currentView === 'map' ? 'text-[#adc6ff]' : 'text-[#c2c6d6]'
          }`}
        >
          <span className="material-symbols-outlined text-2xl">map</span>
          <span className="text-[10px] font-mono tracking-wider mt-0.5">MAP</span>
        </button>

        <button
          onClick={() => onNavigate('resources')}
          className={`flex flex-col items-center justify-center p-1 cursor-pointer ${
            currentView === 'resources' ? 'text-[#adc6ff]' : 'text-[#c2c6d6]'
          }`}
        >
          <span className="material-symbols-outlined text-2xl">inventory_2</span>
          <span className="text-[10px] font-mono tracking-wider mt-0.5">UNITS</span>
        </button>

        <button
          onClick={() => onNavigate('analytics')}
          className={`flex flex-col items-center justify-center p-1 cursor-pointer ${
            currentView === 'analytics' ? 'text-[#adc6ff]' : 'text-[#c2c6d6]'
          }`}
        >
          <span className="material-symbols-outlined text-2xl">insights</span>
          <span className="text-[10px] font-mono tracking-wider mt-0.5">ANALYTICS</span>
        </button>
      </nav>
    </>
  );
};
