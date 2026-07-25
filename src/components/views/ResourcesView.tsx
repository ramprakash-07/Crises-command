import React, { useState } from 'react';
import { ResourceUnit, ZoneCapacity } from '../../types';

interface ResourcesViewProps {
  resources: ResourceUnit[];
  zones: ZoneCapacity[];
  onToggleUnitStatus: (unitId: string) => void;
  onAuthorizeReallocation: () => void;
}

export const ResourcesView: React.FC<ResourcesViewProps> = ({
  resources,
  zones,
  onToggleUnitStatus,
  onAuthorizeReallocation
}) => {
  const [reallocationDismissed, setReallocationDismissed] = useState(false);
  const [reauthorized, setReauthorized] = useState(false);
  const [filterType, setFilterType] = useState<string>('ALL');

  const filteredUnits = resources.filter((u) => {
    if (filterType === 'ALL') return true;
    return u.type === filterType;
  });

  const handleAuthorize = () => {
    setReauthorized(true);
    onAuthorizeReallocation();
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-y-auto bg-[#051424] p-4 md:p-6 pb-20 md:pb-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-[#273647] pb-4">
        <div>
          <h1 className="font-bold text-2xl md:text-3xl text-[#d4e4fa] m-0">Resource Management</h1>
          <p className="text-[#c2c6d6] text-xs font-mono mt-1">
            Real-time unit deployment & capacity allocation
          </p>
        </div>
      </div>

      {/* Suggested Reallocation Warning Banner */}
      {!reallocationDismissed && (
        <div className="border border-[#f59e0b]/60 bg-[#f59e0b]/10 rounded-lg p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-[#f59e0b] text-2xl shrink-0 mt-0.5">
              warning
            </span>
            <div>
              <div className="font-mono text-xs font-bold text-[#f59e0b] uppercase tracking-wider">
                SUGGESTED REALLOCATION
              </div>
              <div className="text-sm text-[#d4e4fa] font-sans mt-0.5">
                Zone 3 Fire Units at capacity ({zones.find((z) => z.id === 'Z-03')?.utilizationPct || 92}%) — reassign 2 units from Zone 1?
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {reauthorized ? (
              <span className="font-mono text-xs text-[#4edea3] font-bold bg-[#4edea3]/20 border border-[#4edea3]/40 px-3 py-1.5 rounded">
                REALLOCATION AUTHORIZED!
              </span>
            ) : (
              <>
                <button
                  onClick={() => setReallocationDismissed(true)}
                  className="bg-[#1c2b3c] hover:bg-[#273647] text-[#c2c6d6] font-mono text-xs px-4 py-2 rounded transition-colors cursor-pointer"
                >
                  IGNORE
                </button>
                <button
                  onClick={handleAuthorize}
                  className="bg-[#f59e0b] hover:bg-[#d97706] text-black font-mono text-xs font-bold px-4 py-2 rounded transition-colors cursor-pointer shadow-md"
                >
                  AUTHORIZE
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Resource Stat Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div className="bg-[#0d1c2d] border border-[#273647] rounded-lg p-4 flex flex-col gap-2">
          <div className="flex justify-between items-center text-[#c2c6d6] font-mono text-xs">
            <span>AMBULANCES</span>
            <span className="material-symbols-outlined text-[#3b82f6]">airport_shuttle</span>
          </div>
          <div className="flex items-baseline justify-between mt-1">
            <span className="font-bold text-2xl text-[#d4e4fa] font-mono">42 / 50</span>
            <span className="font-mono text-xs text-[#3b82f6] font-bold">84%</span>
          </div>
          <div className="w-full bg-[#1c2b3c] h-1.5 rounded-full overflow-hidden mt-1">
            <div className="bg-[#3b82f6] h-full w-[84%]"></div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-[#0d1c2d] border border-[#273647] rounded-lg p-4 flex flex-col gap-2">
          <div className="flex justify-between items-center text-[#c2c6d6] font-mono text-xs">
            <span>FIRE UNITS</span>
            <span className="material-symbols-outlined text-[#ef4444]">local_fire_department</span>
          </div>
          <div className="flex items-baseline justify-between mt-1">
            <span className="font-bold text-2xl text-[#d4e4fa] font-mono">28 / 30</span>
            <span className="font-mono text-xs text-[#ef4444] font-bold">93%</span>
          </div>
          <div className="w-full bg-[#1c2b3c] h-1.5 rounded-full overflow-hidden mt-1">
            <div className="bg-[#ef4444] h-full w-[93%]"></div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-[#0d1c2d] border border-[#273647] rounded-lg p-4 flex flex-col gap-2">
          <div className="flex justify-between items-center text-[#c2c6d6] font-mono text-xs">
            <span>MED TEAMS</span>
            <span className="material-symbols-outlined text-[#a855f7]">medical_services</span>
          </div>
          <div className="flex items-baseline justify-between mt-1">
            <span className="font-bold text-2xl text-[#d4e4fa] font-mono">15 / 45</span>
            <span className="font-mono text-xs text-[#a855f7] font-bold">33%</span>
          </div>
          <div className="w-full bg-[#1c2b3c] h-1.5 rounded-full overflow-hidden mt-1">
            <div className="bg-[#a855f7] h-full w-[33%]"></div>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-[#0d1c2d] border border-[#273647] rounded-lg p-4 flex flex-col gap-2">
          <div className="flex justify-between items-center text-[#c2c6d6] font-mono text-xs">
            <span>SHELTERS</span>
            <span className="material-symbols-outlined text-[#4edea3]">night_shelter</span>
          </div>
          <div className="flex items-baseline justify-between mt-1">
            <span className="font-bold text-2xl text-[#d4e4fa] font-mono">8 / 10</span>
            <span className="font-mono text-xs text-[#4edea3] font-bold">80%</span>
          </div>
          <div className="w-full bg-[#1c2b3c] h-1.5 rounded-full overflow-hidden mt-1">
            <div className="bg-[#4edea3] h-full w-[80%]"></div>
          </div>
        </div>
      </div>

      {/* Capacity Utilization by Zone Bars */}
      <div className="bg-[#0d1c2d] border border-[#273647] rounded-lg p-4 flex flex-col gap-4">
        <h3 className="font-mono text-xs font-bold text-[#d4e4fa] uppercase tracking-wider">
          Capacity Utilization by Zone
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {zones.map((z) => (
            <div key={z.id} className="bg-[#051424] p-3 rounded border border-[#1c2b3c] space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[#d4e4fa] font-bold">{z.name}</span>
                <span
                  className={
                    z.utilizationPct >= 90
                      ? 'text-[#ef4444] font-bold'
                      : z.utilizationPct >= 70
                      ? 'text-[#f59e0b] font-bold'
                      : 'text-[#4edea3] font-bold'
                  }
                >
                  {z.utilizationPct}%
                </span>
              </div>
              <div className="w-full h-2 bg-[#1c2b3c] rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    z.utilizationPct >= 90
                      ? 'bg-[#ef4444] shadow-[0_0_8px_#ef4444]'
                      : z.utilizationPct >= 70
                      ? 'bg-[#f59e0b]'
                      : 'bg-[#4edea3]'
                  }`}
                  style={{ width: `${z.utilizationPct}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Units Grid & Category Filter */}
      <div className="bg-[#0d1c2d] border border-[#273647] rounded-lg p-4 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-[#273647] pb-3">
          <h3 className="font-mono text-xs font-bold text-[#d4e4fa] uppercase tracking-wider">
            Unit Deployment Roster
          </h3>

          <div className="flex bg-[#051424] p-0.5 rounded border border-[#273647] font-mono text-xs">
            {['ALL', 'AMBULANCE', 'FIRE', 'MED', 'SHELTER'].map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-3 py-1 rounded transition-colors cursor-pointer ${
                  filterType === type
                    ? 'bg-[#4d8eff] text-[#001a42] font-bold'
                    : 'text-[#c2c6d6] hover:text-white'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Units Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredUnits.map((unit) => {
            const isDeployed = unit.status === 'DEPLOYED';
            return (
              <div
                key={unit.id}
                className="bg-[#051424] border border-[#1c2b3c] rounded-lg p-4 flex flex-col justify-between gap-3 relative overflow-hidden group hover:border-[#424754]"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-mono text-sm font-bold text-[#d4e4fa] block">{unit.name}</span>
                    <span className="font-mono text-[10px] text-[#8c909f]">{unit.zone}</span>
                  </div>
                  <span
                    className={`font-mono text-[9px] px-2 py-0.5 rounded font-bold uppercase ${
                      isDeployed
                        ? 'bg-[#ef4444]/20 text-[#ffb4ab] border border-[#ef4444]/40'
                        : 'bg-[#4edea3]/20 text-[#4edea3] border border-[#4edea3]/40'
                    }`}
                  >
                    {unit.status}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono text-[#c2c6d6]">
                    <span>Capacity Load</span>
                    <span>{unit.capacityPct}%</span>
                  </div>
                  <div className="w-full bg-[#1c2b3c] h-1.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${
                        unit.capacityPct && unit.capacityPct >= 90
                          ? 'bg-[#ef4444]'
                          : 'bg-[#3b82f6]'
                      }`}
                      style={{ width: `${unit.capacityPct}%` }}
                    ></div>
                  </div>
                </div>

                <button
                  onClick={() => onToggleUnitStatus(unit.id)}
                  className={`w-full py-2 font-mono text-xs font-bold rounded transition-colors cursor-pointer border ${
                    isDeployed
                      ? 'border-[#3b82f6]/50 text-[#3b82f6] hover:bg-[#3b82f6]/10'
                      : 'border-[#ef4444]/50 text-[#ef4444] hover:bg-[#ef4444]/10'
                  }`}
                >
                  {isDeployed ? 'RECALL UNIT' : 'DEPLOY UNIT'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
