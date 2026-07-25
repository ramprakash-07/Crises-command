import React from 'react';
import { Incident, AlertItem } from '../../types';

interface DashboardViewProps {
  incidents: Incident[];
  alerts: AlertItem[];
  onSelectIncident: (incident: Incident) => void;
  onNavigateToMap: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  incidents,
  alerts,
  onSelectIncident,
  onNavigateToMap
}) => {
  const activeIncidents = incidents.filter((i) => i.status !== 'RESOLVED');
  const criticalCount = incidents.filter((i) => i.severity >= 80).length;
  const warningCount = incidents.filter((i) => i.severity >= 40 && i.severity < 80).length;
  const infoCount = incidents.filter((i) => i.severity < 40).length;

  return (
    <div className="flex-1 flex flex-col h-full overflow-y-auto overflow-x-hidden bg-[#0f1420] pb-16 md:pb-6">
      {/* Dashboard Header */}
      <header className="hidden md:flex justify-between items-center w-full px-6 py-6 shrink-0 border-b border-[#1c2b3c]">
        <div>
          <h1 className="font-bold text-2xl md:text-3xl text-[#d4e4fa] tracking-tight m-0">
            Command Overview
          </h1>
          <p className="text-[#c2c6d6] text-sm mt-1">Real-time tactical situational awareness.</p>
        </div>

        <div className="flex gap-4 items-center">
          <div className="flex items-center bg-[#122131] px-3 py-1.5 rounded tactical-border text-[#c2c6d6]">
            <span className="w-2 h-2 rounded-full bg-[#4edea3] mr-2 animate-pulse"></span>
            <span className="font-mono text-xs font-semibold">LIVE FEED ACTIVE</span>
          </div>
          <button className="w-10 h-10 rounded bg-[#0d1c2d] tactical-border flex items-center justify-center text-[#c2c6d6] hover:bg-[#273647] transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-xl">notifications</span>
          </button>
        </div>
      </header>

      {/* Content Grid */}
      <div className="flex-1 p-4 md:p-6 pt-4 flex flex-col lg:flex-row gap-6 h-full min-h-0">
        {/* Left/Center Column (Stats & Map) */}
        <div className="flex-1 flex flex-col gap-6 min-w-0">
          
          {/* 4 Stat Cards Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
            {/* Stat 1 */}
            <div className="bg-[#0f1420] p-4 rounded-lg tactical-border flex flex-col gap-2 relative overflow-hidden group hover:bg-[#0d1c2d] transition-colors cursor-pointer">
              <div className="flex justify-between items-start">
                <span className="font-mono text-xs text-[#c2c6d6] uppercase">Active Incidents</span>
                <span className="material-symbols-outlined text-[#ef4444] text-lg">warning</span>
              </div>
              <div className="flex items-end gap-3 mt-1">
                <span className="font-bold text-3xl md:text-4xl text-[#d4e4fa] leading-none">
                  {activeIncidents.length}
                </span>
                <span className="font-mono text-xs text-[#ef4444] bg-[#ef4444]/10 px-1.5 py-0.5 rounded flex items-center mb-1">
                  <span className="material-symbols-outlined text-[14px]">arrow_upward</span> 12%
                </span>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-8 opacity-25 pointer-events-none">
                <svg className="w-full h-full fill-none stroke-[#ef4444] stroke-2" viewBox="0 0 100 20">
                  <path d="M0,15 L20,12 L40,18 L60,8 L80,10 L100,2" />
                </svg>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="bg-[#0f1420] p-4 rounded-lg tactical-border flex flex-col gap-2 relative overflow-hidden group hover:bg-[#0d1c2d] transition-colors cursor-pointer">
              <div className="flex justify-between items-start">
                <span className="font-mono text-xs text-[#c2c6d6] uppercase">Affected People</span>
                <span className="material-symbols-outlined text-orange-400 text-lg">groups</span>
              </div>
              <div className="flex items-end gap-3 mt-1">
                <span className="font-bold text-3xl md:text-4xl text-[#d4e4fa] leading-none">1.2k</span>
                <span className="font-mono text-xs text-[#ef4444] bg-[#ef4444]/10 px-1.5 py-0.5 rounded flex items-center mb-1">
                  <span className="material-symbols-outlined text-[14px]">arrow_upward</span> 5%
                </span>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-8 opacity-25 pointer-events-none">
                <svg className="w-full h-full fill-none stroke-orange-400 stroke-2" viewBox="0 0 100 20">
                  <path d="M0,18 L20,15 L40,16 L60,10 L80,12 L100,4" />
                </svg>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="bg-[#0f1420] p-4 rounded-lg tactical-border flex flex-col gap-2 relative overflow-hidden group hover:bg-[#0d1c2d] transition-colors cursor-pointer">
              <div className="flex justify-between items-start">
                <span className="font-mono text-xs text-[#c2c6d6] uppercase">Deployed Units</span>
                <span className="material-symbols-outlined text-[#adc6ff] text-lg">local_shipping</span>
              </div>
              <div className="flex items-end gap-3 mt-1">
                <span className="font-bold text-3xl md:text-4xl text-[#d4e4fa] leading-none">89</span>
                <span className="font-mono text-xs text-[#4edea3] bg-[#4edea3]/10 px-1.5 py-0.5 rounded flex items-center mb-1">
                  <span className="material-symbols-outlined text-[14px]">arrow_downward</span> 2%
                </span>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-8 opacity-25 pointer-events-none">
                <svg className="w-full h-full fill-none stroke-[#adc6ff] stroke-2" viewBox="0 0 100 20">
                  <path d="M0,5 L20,8 L40,4 L60,12 L80,10 L100,15" />
                </svg>
              </div>
            </div>

            {/* Stat 4 */}
            <div className="bg-[#0f1420] p-4 rounded-lg tactical-border flex flex-col gap-2 relative overflow-hidden group hover:bg-[#0d1c2d] transition-colors cursor-pointer">
              <div className="flex justify-between items-start">
                <span className="font-mono text-xs text-[#c2c6d6] uppercase">Resolved Incidents</span>
                <span className="material-symbols-outlined text-[#4edea3] text-lg">check_circle</span>
              </div>
              <div className="flex items-end gap-3 mt-1">
                <span className="font-bold text-3xl md:text-4xl text-[#d4e4fa] leading-none">312</span>
                <span className="font-mono text-xs text-[#4edea3] bg-[#4edea3]/10 px-1.5 py-0.5 rounded flex items-center mb-1">
                  <span className="material-symbols-outlined text-[14px]">arrow_upward</span> 18%
                </span>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-8 opacity-25 pointer-events-none">
                <svg className="w-full h-full fill-none stroke-[#4edea3] stroke-2" viewBox="0 0 100 20">
                  <path d="M0,18 L20,12 L40,15 L60,5 L80,8 L100,2" />
                </svg>
              </div>
            </div>
          </div>

          {/* Middle Section: Donut Chart & Tactical Map */}
          <div className="flex-1 flex flex-col xl:flex-row gap-6 min-h-[380px]">
            
            {/* Incident Status Donut Representation */}
            <div className="w-full xl:w-1/3 bg-[#0d1c2d] rounded-lg tactical-border flex flex-col">
              <div className="p-3 border-b border-[#273647] flex items-center gap-2 bg-[#0a0e17] rounded-t-lg">
                <span className="material-symbols-outlined text-[#c2c6d6] text-lg">pie_chart</span>
                <span className="font-mono text-xs font-bold text-[#d4e4fa] uppercase">
                  INCIDENT STATUS
                </span>
              </div>
              <div className="flex-1 p-4 flex flex-col items-center justify-center relative">
                {/* Donut Chart Visual */}
                <div
                  className="relative w-44 h-44 rounded-full flex items-center justify-center shadow-lg"
                  style={{
                    background:
                      'conic-gradient(#ef4444 0% 35%, #f97316 35% 60%, #3b82f6 60% 100%)'
                  }}
                >
                  <div className="w-32 h-32 bg-[#0d1c2d] rounded-full flex flex-col items-center justify-center z-10 shadow-inner">
                    <span className="font-bold text-3xl text-[#d4e4fa] leading-none">
                      {activeIncidents.length}
                    </span>
                    <span className="font-mono text-[10px] text-[#c2c6d6] mt-1 tracking-wider uppercase">
                      TOTAL ACTIVE
                    </span>
                  </div>
                </div>

                {/* Legend */}
                <div className="w-full mt-6 space-y-2 px-2">
                  <div className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded bg-[#ef4444]"></div>
                      <span className="text-[#c2c6d6] font-mono">CRITICAL</span>
                    </div>
                    <span className="font-mono font-bold text-[#d4e4fa]">{criticalCount || 15}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded bg-[#f97316]"></div>
                      <span className="text-[#c2c6d6] font-mono">WARNING</span>
                    </div>
                    <span className="font-mono font-bold text-[#d4e4fa]">{warningCount || 10}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded bg-[#3b82f6]"></div>
                      <span className="text-[#c2c6d6] font-mono">INFO</span>
                    </div>
                    <span className="font-mono font-bold text-[#d4e4fa]">{infoCount || 17}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Tactical Map Preview */}
            <div className="w-full xl:w-2/3 bg-[#0d1c2d] rounded-lg tactical-border flex flex-col relative overflow-hidden h-[380px] xl:h-auto">
              <div className="absolute top-0 left-0 w-full p-3 border-b border-[#273647]/60 flex justify-between items-center bg-[#0a0e17]/90 backdrop-blur z-20 rounded-t-lg">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#adc6ff] text-lg">
                    satellite_alt
                  </span>
                  <span className="font-mono text-xs font-bold text-[#d4e4fa] uppercase">
                    LIVE TACTICAL MAP
                  </span>
                </div>
                <div className="flex gap-2 items-center">
                  <span className="text-[10px] bg-[#ef4444]/20 text-[#ffb4ab] border border-[#ef4444]/30 px-2 py-0.5 rounded font-mono uppercase">
                    {criticalCount} Critical
                  </span>
                  <button
                    onClick={onNavigateToMap}
                    className="text-xs font-mono text-[#adc6ff] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Expand</span>
                    <span className="material-symbols-outlined text-sm">open_in_full</span>
                  </button>
                </div>
              </div>

              {/* Map Canvas Visual */}
              <div className="flex-1 w-full h-full relative bg-[#050a14] flex items-center justify-center map-grid">
                {/* Zone Polygon Overlays */}
                <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none">
                  <polygon points="10%,10% 40%,15% 35%,45% 15%,40%" fill="rgba(239, 68, 68, 0.2)" stroke="#ef4444" strokeWidth="1" />
                  <polygon points="50%,20% 85%,15% 90%,60% 60%,55%" fill="rgba(249, 115, 22, 0.2)" stroke="#f97316" strokeWidth="1" />
                </svg>

                {/* Interactive Incident Pins on Map */}
                {incidents.map((inc) => (
                  <div
                    key={inc.id}
                    onClick={() => onSelectIncident(inc)}
                    className="absolute cursor-pointer group z-10 transition-transform hover:scale-125"
                    style={{ left: `${inc.coordinates.x}%`, top: `${inc.coordinates.y}%` }}
                    title={`${inc.id}: ${inc.title}`}
                  >
                    <div
                      className={`w-3.5 h-3.5 rounded-full relative z-10 shadow-md ${
                        inc.severity >= 80
                          ? 'bg-[#ef4444]'
                          : inc.severity >= 40
                          ? 'bg-[#f97316]'
                          : 'bg-[#3b82f6]'
                      }`}
                    ></div>
                    <div
                      className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border animate-map-ping z-0 ${
                        inc.severity >= 80 ? 'border-[#ef4444]' : 'border-[#3b82f6]'
                      }`}
                    ></div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Right Sidebar: Recent Alerts Feed */}
        <div className="w-full lg:w-80 xl:w-96 bg-[#0d1c2d] rounded-lg tactical-border flex flex-col shrink-0 h-[480px] lg:h-auto">
          <div className="p-3 border-b border-[#273647] flex justify-between items-center bg-[#0a0e17] rounded-t-lg shrink-0">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#c2c6d6] text-lg">list_alt</span>
              <span className="font-mono text-xs font-bold text-[#d4e4fa] uppercase">
                RECENT ALERTS
              </span>
            </div>
            <button className="text-[#c2c6d6] hover:text-[#adc6ff] transition-colors cursor-pointer">
              <span className="material-symbols-outlined text-lg">filter_list</span>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-2 space-y-2 flex flex-col bg-[#051424]">
            {alerts.map((alt) => {
              const matchingIncident = incidents.find((i) => i.title.toLowerCase().includes(alt.title.toLowerCase().split('-')[0].trim()));
              return (
                <div
                  key={alt.id}
                  onClick={() => {
                    if (matchingIncident) onSelectIncident(matchingIncident);
                    else if (incidents[0]) onSelectIncident(incidents[0]);
                  }}
                  className={`bg-[#0f1420] border rounded p-3 flex gap-3 relative overflow-hidden transition-all cursor-pointer hover:bg-[#1c2b3c] ${
                    alt.severity === 'critical'
                      ? 'border-[#ef4444]/40 animate-pulse-border'
                      : 'border-[#273647]'
                  }`}
                >
                  <div
                    className={`absolute left-0 top-0 bottom-0 w-1 ${
                      alt.severity === 'critical'
                        ? 'bg-[#ef4444]'
                        : alt.severity === 'warning'
                        ? 'bg-[#f97316]'
                        : 'bg-[#3b82f6]'
                    }`}
                  ></div>

                  <div className="shrink-0 pt-0.5">
                    <span
                      className={`material-symbols-outlined ${
                        alt.severity === 'critical'
                          ? 'text-[#ef4444]'
                          : alt.severity === 'warning'
                          ? 'text-[#f97316]'
                          : 'text-[#3b82f6]'
                      }`}
                    >
                      {alt.icon}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-mono text-xs font-bold text-[#d4e4fa] truncate">
                        {alt.title}
                      </h4>
                      <span className="font-mono text-[9px] text-[#8c909f] shrink-0 ml-2">
                        {alt.timeAgo}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-[#8c909f] text-xs">
                      <span className="material-symbols-outlined text-[14px]">location_on</span>
                      <span className="truncate">{alt.location}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
