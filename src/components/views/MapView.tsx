import React, { useState } from 'react';
import { Incident } from '../../types';

interface MapViewProps {
  incidents: Incident[];
  onSelectIncident: (incident: Incident) => void;
  isWarRoom: boolean;
  onToggleWarRoom: () => void;
}

export const MapView: React.FC<MapViewProps> = ({
  incidents,
  onSelectIncident,
  isWarRoom,
  onToggleWarRoom
}) => {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [selectedPopupIncident, setSelectedPopupIncident] = useState<Incident | null>(incidents[0] || null);
  const [activeTypeFilter, setActiveTypeFilter] = useState<'ALL' | 'FIRE' | 'FLOOD' | 'ROAD' | 'MED'>('ALL');

  const handleZoom = (delta: number) => {
    setZoomLevel((prev) => Math.min(2, Math.max(0.8, prev + delta)));
  };

  const filteredIncidents = incidents.filter((inc) => {
    if (activeTypeFilter === 'ALL') return true;
    if (activeTypeFilter === 'FIRE') return inc.type.includes('Fire');
    if (activeTypeFilter === 'FLOOD') return inc.type.includes('Flood');
    if (activeTypeFilter === 'ROAD') return inc.type.includes('Power') || inc.type.includes('Breach');
    if (activeTypeFilter === 'MED') return inc.type.includes('Medical');
    return true;
  });

  return (
    <div className={`flex-1 relative w-full h-full bg-[#05101c] overflow-hidden flex flex-col ${isWarRoom ? 'war-room-mode' : ''}`}>
      
      {/* Map Canvas Container */}
      <div
        className="absolute inset-0 z-0 overflow-hidden transition-transform duration-300 map-grid"
        style={{ transform: `scale(${zoomLevel})` }}
      >
        {/* Grid Overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(#1e293b 1px, transparent 1px), linear-gradient(90deg, #1e293b 1px, transparent 1px)',
            backgroundSize: '100px 100px'
          }}
        ></div>

        {/* Tactical Polygon Hazard Zones */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          {/* Zone 3 Hazard Area */}
          <polygon
            fill="rgba(239, 68, 68, 0.15)"
            stroke="#ef4444"
            strokeWidth="1.5"
            points="200,120 420,180 370,340 160,280"
          />
          {/* Zone 2 Caution Area */}
          <polygon
            fill="rgba(249, 115, 22, 0.15)"
            stroke="#f97316"
            strokeWidth="1.5"
            points="620,220 840,120 940,280 780,440"
          />
        </svg>

        {/* Map Incident Pins */}
        {filteredIncidents.map((inc) => {
          const isCritical = inc.severity >= 80;
          return (
            <div
              key={inc.id}
              onClick={() => setSelectedPopupIncident(inc)}
              className="absolute group cursor-pointer z-10 transition-transform hover:scale-125"
              style={{
                left: `${inc.coordinates.x}%`,
                top: `${inc.coordinates.y}%`,
                transform: 'translate(-50%, -50%)'
              }}
            >
              {isCritical && (
                <div className="absolute inset-0 rounded-full border-2 border-[#ef4444] animate-map-ping pointer-events-none"></div>
              )}

              <div
                className={`w-8 h-8 flex items-center justify-center rounded-sm rotate-45 border shadow-lg ${
                  inc.type.includes('Fire')
                    ? 'bg-[#dc2626] border-[#f87171] shadow-[0_0_12px_rgba(220,38,38,0.8)]'
                    : inc.type.includes('Flood')
                    ? 'bg-[#2563eb] border-[#60a5fa] shadow-[0_0_12px_rgba(37,99,235,0.8)]'
                    : inc.type.includes('Medical')
                    ? 'bg-[#9333ea] border-[#c084fc] shadow-[0_0_12px_rgba(147,51,234,0.8)]'
                    : 'bg-[#ea580c] border-[#fb923c] shadow-[0_0_12px_rgba(234,88,12,0.8)]'
                }`}
              >
                <span
                  className="material-symbols-outlined text-white -rotate-45 text-sm"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  {inc.type.includes('Fire')
                    ? 'local_fire_department'
                    : inc.type.includes('Flood')
                    ? 'water_drop'
                    : inc.type.includes('Medical')
                    ? 'medical_services'
                    : 'traffic'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pop-up Card Modal on Map */}
      {selectedPopupIncident && (
        <div
          className="absolute z-30 bg-[#0f1420] border border-[#ef4444] rounded-lg shadow-[0_0_20px_rgba(239,68,68,0.3)] w-72 md:w-80 transition-all"
          style={{
            left: `${Math.min(70, Math.max(15, selectedPopupIncident.coordinates.x))}%`,
            top: `${Math.min(70, Math.max(20, selectedPopupIncident.coordinates.y - 15))}%`
          }}
        >
          <div className="bg-[#93000a]/40 p-2.5 border-b border-[#ef4444]/50 flex justify-between items-center rounded-t-lg">
            <div className="flex items-center gap-2 text-[#ffb4ab] font-mono text-xs font-bold">
              <span className="material-symbols-outlined text-base">local_fire_department</span>
              <span>{selectedPopupIncident.id}</span>
            </div>
            <button
              onClick={() => setSelectedPopupIncident(null)}
              className="text-[#8c909f] hover:text-white cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>

          <div className="p-3.5 space-y-2">
            <div className="text-white font-bold text-sm">{selectedPopupIncident.title}</div>
            <div className="text-[#c2c6d6] text-xs font-sans leading-relaxed">
              {selectedPopupIncident.description}
            </div>

            <div className="flex justify-between items-center pt-2">
              <div className="bg-[#ef4444]/20 text-[#ffb4ab] font-mono text-[10px] px-2 py-1 rounded border border-[#ef4444]/40 uppercase font-bold">
                SEVERITY {selectedPopupIncident.severity}
              </div>
              <button
                onClick={() => {
                  onSelectIncident(selectedPopupIncident);
                  setSelectedPopupIncident(null);
                }}
                className="text-[#adc6ff] hover:underline font-mono text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <span>DETAILS</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Control Panel (Top-Right) */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
        <div className="bg-[#1c2b3c] border border-[#424754] rounded-lg flex flex-col shadow-lg overflow-hidden">
          <button
            onClick={() => handleZoom(0.2)}
            className="p-2.5 text-[#d4e4fa] hover:bg-[#273647] hover:text-[#adc6ff] transition-colors border-b border-[#424754] cursor-pointer"
            title="Zoom In"
          >
            <span className="material-symbols-outlined text-base">add</span>
          </button>
          <button
            onClick={() => handleZoom(-0.2)}
            className="p-2.5 text-[#d4e4fa] hover:bg-[#273647] hover:text-[#adc6ff] transition-colors border-b border-[#424754] cursor-pointer"
            title="Zoom Out"
          >
            <span className="material-symbols-outlined text-base">remove</span>
          </button>
          <button
            onClick={() => setZoomLevel(1)}
            className="p-2.5 text-[#d4e4fa] hover:bg-[#273647] hover:text-[#adc6ff] transition-colors cursor-pointer"
            title="Reset Location"
          >
            <span className="material-symbols-outlined text-base">my_location</span>
          </button>
        </div>

        <div className="bg-[#1c2b3c] border border-[#424754] rounded-lg flex flex-col shadow-lg overflow-hidden mt-1">
          <button
            onClick={onToggleWarRoom}
            className={`p-2.5 transition-colors cursor-pointer relative group ${
              isWarRoom ? 'bg-[#93000a] text-white animate-pulse' : 'text-[#ef4444] hover:bg-[#273647]'
            }`}
            title="War Room Mode"
          >
            <span className="material-symbols-outlined text-base">warning</span>
            <span className="absolute right-full mr-2 top-1/2 -translate-y-1/2 bg-[#273647] border border-[#424754] px-2 py-1 rounded text-[10px] font-mono text-[#d4e4fa] opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity pointer-events-none">
              WAR ROOM MODE
            </span>
          </button>
        </div>
      </div>

      {/* Floating Stat Strip (Bottom Center) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[#1c2b3c] border border-[#424754] rounded-full px-4 py-2 flex items-center gap-4 shadow-xl z-20">
        <div className="flex items-center gap-2 border-r border-[#424754] pr-4 font-mono text-xs">
          <div className="w-2.5 h-2.5 rounded-full bg-[#ef4444] animate-pulse"></div>
          <span className="text-[#d4e4fa] font-bold">{filteredIncidents.length} ACTIVE PINS</span>
        </div>

        <div className="flex gap-2 font-mono text-xs">
          <button
            onClick={() => setActiveTypeFilter('ALL')}
            className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
              activeTypeFilter === 'ALL'
                ? 'bg-[#4d8eff] text-[#001a42] font-bold'
                : 'text-[#c2c6d6] hover:bg-[#273647]'
            }`}
          >
            ALL
          </button>
          <button
            onClick={() => setActiveTypeFilter('FIRE')}
            className={`px-2 py-1 rounded border transition-colors cursor-pointer ${
              activeTypeFilter === 'FIRE'
                ? 'bg-[#ef4444] text-white border-[#ef4444]'
                : 'bg-[#ef4444]/20 text-[#ffb4ab] border-[#ef4444]/40 hover:bg-[#ef4444]/30'
            }`}
          >
            FIRE
          </button>
          <button
            onClick={() => setActiveTypeFilter('FLOOD')}
            className={`px-2 py-1 rounded border transition-colors cursor-pointer ${
              activeTypeFilter === 'FLOOD'
                ? 'bg-[#3b82f6] text-white border-[#3b82f6]'
                : 'bg-[#3b82f6]/20 text-[#adc6ff] border-[#3b82f6]/40 hover:bg-[#3b82f6]/30'
            }`}
          >
            FLOOD
          </button>
          <button
            onClick={() => setActiveTypeFilter('ROAD')}
            className={`px-2 py-1 rounded border transition-colors cursor-pointer ${
              activeTypeFilter === 'ROAD'
                ? 'bg-[#f97316] text-white border-[#f97316]'
                : 'bg-[#f97316]/20 text-[#ffdad6] border-[#f97316]/40 hover:bg-[#f97316]/30'
            }`}
          >
            ROAD
          </button>
          <button
            onClick={() => setActiveTypeFilter('MED')}
            className={`px-2 py-1 rounded border transition-colors cursor-pointer ${
              activeTypeFilter === 'MED'
                ? 'bg-[#a855f7] text-white border-[#a855f7]'
                : 'bg-[#a855f7]/20 text-[#e9d5ff] border-[#a855f7]/40 hover:bg-[#a855f7]/30'
            }`}
          >
            MED
          </button>
        </div>
      </div>
    </div>
  );
};
