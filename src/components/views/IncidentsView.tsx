import React, { useState } from 'react';
import { Incident, IncidentStatus } from '../../types';

interface IncidentsViewProps {
  incidents: Incident[];
  selectedIncident: Incident | null;
  onSelectIncident: (incident: Incident) => void;
}

export const IncidentsView: React.FC<IncidentsViewProps> = ({
  incidents,
  selectedIncident,
  onSelectIncident
}) => {
  const [filter, setFilter] = useState<'ALL' | IncidentStatus>('ALL');

  const filteredIncidents = incidents.filter((inc) => {
    if (filter === 'ALL') return true;
    return inc.status === filter;
  });

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#051424]">
      {/* Page Header */}
      <header className="px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#273647] shrink-0">
        <div>
          <h1 className="font-bold text-2xl md:text-3xl text-[#d4e4fa] m-0">
            Incidents Management
          </h1>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-3 overflow-x-auto pb-1 md:pb-0">
          <div className="flex bg-[#122131] rounded border border-[#273647] p-0.5 shrink-0 font-mono text-xs">
            <button
              onClick={() => setFilter('ALL')}
              className={`px-3 py-1.5 rounded transition-all cursor-pointer ${
                filter === 'ALL'
                  ? 'bg-[#4d8eff] text-[#001a42] font-bold shadow'
                  : 'text-[#c2c6d6] hover:text-[#d4e4fa]'
              }`}
            >
              ALL
            </button>
            <button
              onClick={() => setFilter('ACTIVE')}
              className={`px-3 py-1.5 rounded transition-all cursor-pointer ${
                filter === 'ACTIVE'
                  ? 'bg-[#4d8eff] text-[#001a42] font-bold shadow'
                  : 'text-[#c2c6d6] hover:text-[#d4e4fa]'
              }`}
            >
              ACTIVE
            </button>
            <button
              onClick={() => setFilter('IN PROGRESS')}
              className={`px-3 py-1.5 rounded transition-all cursor-pointer whitespace-nowrap ${
                filter === 'IN PROGRESS'
                  ? 'bg-[#4d8eff] text-[#001a42] font-bold shadow'
                  : 'text-[#c2c6d6] hover:text-[#d4e4fa]'
              }`}
            >
              IN PROGRESS
            </button>
            <button
              onClick={() => setFilter('RESOLVED')}
              className={`px-3 py-1.5 rounded transition-all cursor-pointer ${
                filter === 'RESOLVED'
                  ? 'bg-[#4d8eff] text-[#001a42] font-bold shadow'
                  : 'text-[#c2c6d6] hover:text-[#d4e4fa]'
              }`}
            >
              RESOLVED
            </button>
          </div>
        </div>
      </header>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col gap-6">
        {/* Chart Section: Incidents Over Time (24h) */}
        <section className="bg-[#0d1c2d] border border-[#273647] rounded-lg p-4 flex flex-col gap-3 shrink-0">
          <div className="flex justify-between items-center">
            <h3 className="font-mono text-xs font-bold text-[#d4e4fa] uppercase tracking-wider">
              Incidents Over Time (24h)
            </h3>
            <span className="font-mono text-[10px] text-[#ef4444] bg-[#ef4444]/10 px-2 py-0.5 rounded border border-[#ef4444]/20 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444] animate-pulse"></span> LIVE
            </span>
          </div>

          <div className="relative h-44 w-full chart-grid rounded border border-[#273647]/50 overflow-hidden">
            {/* Gradient Line SVG */}
            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
              <defs>
                <linearGradient id="redGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <path d="M0,80 Q10,75 20,85 T40,60 T60,70 T80,30 T100,40 L100,100 L0,100 Z" fill="url(#redGradient)" />
              <path
                d="M0,80 Q10,75 20,85 T40,60 T60,70 T80,30 T100,40"
                fill="none"
                stroke="#ef4444"
                strokeWidth="2.5"
                className="glow-red"
              />
              <circle cx="20" cy="85" fill="#ef4444" r="3" />
              <circle cx="40" cy="60" fill="#ef4444" r="3" />
              <circle cx="60" cy="70" fill="#ef4444" r="3" />
              <circle cx="80" cy="30" fill="#ef4444" r="3" />
            </svg>

            {/* Labels */}
            <div className="absolute bottom-1 left-2 text-[10px] text-[#8c909f] font-mono">00:00</div>
            <div className="absolute bottom-1 right-2 text-[10px] text-[#8c909f] font-mono">24:00</div>
            <div className="absolute top-2 left-2 text-[10px] text-[#8c909f] font-mono">100</div>
          </div>
        </section>

        {/* Data Table Section */}
        <section className="flex-1 flex flex-col bg-[#010f1f] border border-[#273647] rounded-lg overflow-hidden min-h-[300px]">
          {/* Table Header (Desktop) */}
          <div className="hidden md:grid grid-cols-12 gap-4 p-4 border-b border-[#273647] bg-[#0d1c2d] font-mono text-xs text-[#8c909f] uppercase">
            <div className="col-span-2">ID</div>
            <div className="col-span-3">Type</div>
            <div className="col-span-3">Location</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-1 text-right">Affected</div>
            <div className="col-span-1 text-right">Severity</div>
          </div>

          {/* Table Body */}
          <div className="flex flex-col overflow-y-auto divide-y divide-[#1c2b3c]">
            {filteredIncidents.length === 0 ? (
              <div className="p-8 text-center text-[#8c909f] font-mono text-xs">
                No incidents match filter "{filter}"
              </div>
            ) : (
              filteredIncidents.map((inc) => {
                const isSelected = selectedIncident?.id === inc.id;
                return (
                  <div
                    key={inc.id}
                    onClick={() => onSelectIncident(inc)}
                    className={`grid grid-cols-1 md:grid-cols-12 gap-4 p-4 transition-colors cursor-pointer relative group ${
                      isSelected
                        ? 'bg-[#122131] border-l-4 border-[#ef4444]'
                        : 'hover:bg-[#0d1c2d] border-l-4 border-transparent'
                    }`}
                  >
                    {/* Mobile Card Header */}
                    <div className="md:hidden flex justify-between items-center mb-1">
                      <span className="font-mono text-xs font-bold text-[#d4e4fa]">{inc.id}</span>
                      <span className="bg-[#ef4444]/20 text-[#ffb4ab] px-2 py-0.5 rounded font-mono text-[10px] border border-[#ef4444]/50">
                        {inc.severity}
                      </span>
                    </div>

                    <div className="hidden md:block col-span-2 font-mono text-xs text-[#d4e4fa] font-bold truncate">
                      {inc.id}
                    </div>

                    <div className="col-span-1 md:col-span-3 flex items-center gap-2">
                      <span
                        className={`material-symbols-outlined text-lg ${
                          inc.severity >= 80
                            ? 'text-[#ef4444]'
                            : inc.severity >= 40
                            ? 'text-[#f59e0b]'
                            : 'text-[#3b82f6]'
                        }`}
                      >
                        {inc.type.includes('Fire')
                          ? 'local_fire_department'
                          : inc.type.includes('Flood')
                          ? 'water_drop'
                          : inc.type.includes('Medical')
                          ? 'medical_services'
                          : 'warning'}
                      </span>
                      <span className="font-sans text-sm text-[#d4e4fa]">{inc.type}</span>
                    </div>

                    <div className="col-span-1 md:col-span-3 flex items-center gap-2 text-[#8c909f]">
                      <span className="material-symbols-outlined text-sm">location_on</span>
                      <span className="font-sans text-sm text-[#c2c6d6] truncate">{inc.location}</span>
                    </div>

                    <div className="col-span-1 md:col-span-2 flex items-center">
                      <span
                        className={`font-mono text-[10px] px-2 py-0.5 rounded-sm border uppercase ${
                          inc.status === 'ACTIVE'
                            ? 'bg-[#93000a] text-[#ffdad6] border-[#ef4444]/40 animate-pulse'
                            : inc.status === 'IN PROGRESS'
                            ? 'bg-[#273647] text-[#c2c6d6] border-[#424754]'
                            : 'bg-[#005236] text-[#4edea3] border-[#4edea3]/40'
                        }`}
                      >
                        {inc.status}
                      </span>
                    </div>

                    <div className="hidden md:flex col-span-1 justify-end font-mono text-xs text-[#d4e4fa] items-center">
                      {inc.affectedPeople.toLocaleString()}
                    </div>

                    <div className="hidden md:flex col-span-1 justify-end items-center">
                      <div
                        className={`w-7 h-7 rounded-full border flex items-center justify-center font-mono text-xs font-bold ${
                          inc.severity >= 80
                            ? 'border-[#ef4444] bg-[#ef4444]/15 text-[#ef4444] glow-red'
                            : inc.severity >= 40
                            ? 'border-[#f59e0b] bg-[#f59e0b]/15 text-[#f59e0b]'
                            : 'border-[#3b82f6] bg-[#3b82f6]/15 text-[#3b82f6]'
                        }`}
                      >
                        {inc.severity}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
