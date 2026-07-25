import React, { useState } from 'react';

export const AnalyticsView: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'TODAY' | '7D' | '30D'>('7D');

  return (
    <div className="flex-1 flex flex-col h-full overflow-y-auto bg-[#051424] p-4 md:p-6 pb-20 md:pb-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#273647] pb-4">
        <div>
          <h1 className="font-bold text-2xl md:text-3xl text-[#d4e4fa] m-0">System Analytics</h1>
          <p className="text-[#c2c6d6] text-xs font-mono mt-1">
            Historical incident metrics & operational performance
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex bg-[#0d1c2d] p-0.5 rounded border border-[#273647] font-mono text-xs">
            {['TODAY', '7D', '30D'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range as any)}
                className={`px-3 py-1.5 rounded transition-colors cursor-pointer ${
                  timeRange === range
                    ? 'bg-[#4d8eff] text-[#001a42] font-bold'
                    : 'text-[#c2c6d6] hover:text-white'
                }`}
              >
                {range}
              </button>
            ))}
          </div>

          <button
            onClick={() => alert('Exporting System Analytics PDF...')}
            className="bg-[#1c2b3c] hover:bg-[#273647] border border-[#424754] text-[#d4e4fa] font-mono text-xs font-bold px-3 py-2 rounded flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">download</span>
            <span className="hidden sm:inline">EXPORT REPORT</span>
          </button>
        </div>
      </div>

      {/* KPI Stat Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#0d1c2d] border border-[#273647] rounded-lg p-4 flex flex-col gap-1">
          <span className="font-mono text-xs text-[#c2c6d6] uppercase">Total Incidents</span>
          <span className="font-mono text-3xl font-bold text-[#d4e4fa]">1,248</span>
          <span className="font-mono text-[11px] text-[#4edea3] flex items-center gap-1 mt-1">
            <span className="material-symbols-outlined text-sm">trending_down</span> -8.4% vs last week
          </span>
        </div>

        <div className="bg-[#0d1c2d] border border-[#273647] rounded-lg p-4 flex flex-col gap-1">
          <span className="font-mono text-xs text-[#c2c6d6] uppercase">Avg Response Time</span>
          <span className="font-mono text-3xl font-bold text-[#4edea3]">04:12m</span>
          <span className="font-mono text-[11px] text-[#4edea3] flex items-center gap-1 mt-1">
            <span className="material-symbols-outlined text-sm">speed</span> -32s faster
          </span>
        </div>

        <div className="bg-[#0d1c2d] border border-[#273647] rounded-lg p-4 flex flex-col gap-1">
          <span className="font-mono text-xs text-[#c2c6d6] uppercase">Resolution Rate</span>
          <span className="font-mono text-3xl font-bold text-[#adc6ff]">94.2%</span>
          <span className="font-mono text-[11px] text-[#adc6ff] flex items-center gap-1 mt-1">
            <span className="material-symbols-outlined text-sm">verified</span> +2.1% efficiency
          </span>
        </div>

        <div className="bg-[#0d1c2d] border border-[#273647] rounded-lg p-4 flex flex-col gap-1">
          <span className="font-mono text-xs text-[#c2c6d6] uppercase">Resource Utilization</span>
          <span className="font-mono text-3xl font-bold text-[#f59e0b]">82%</span>
          <span className="font-mono text-[11px] text-[#f59e0b] flex items-center gap-1 mt-1">
            <span className="material-symbols-outlined text-sm">warning</span> Zone 3 Peak
          </span>
        </div>
      </div>

      {/* 4 Tactical Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Chart 1: Incidents by Type Bar Chart */}
        <div className="bg-[#0d1c2d] border border-[#273647] rounded-lg p-4 flex flex-col gap-4">
          <h3 className="font-mono text-xs font-bold text-[#d4e4fa] uppercase tracking-wider">
            Incidents by Category
          </h3>
          <div className="h-52 flex items-end justify-between gap-4 pt-6 px-4 border-b border-[#273647] bg-[#051424] rounded">
            {[
              { label: 'FIRE', val: 420, color: 'bg-[#ef4444]' },
              { label: 'MED', val: 310, color: 'bg-[#a855f7]' },
              { label: 'FLOOD', val: 240, color: 'bg-[#3b82f6]' },
              { label: 'SEC', val: 180, color: 'bg-[#f59e0b]' },
              { label: 'CYBER', val: 98, color: 'bg-[#4edea3]' }
            ].map((bar, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <span className="font-mono text-[10px] text-[#8c909f]">{bar.val}</span>
                <div
                  className={`w-full ${bar.color} rounded-t transition-all duration-500 hover:opacity-80`}
                  style={{ height: `${(bar.val / 420) * 100}%` }}
                ></div>
                <span className="font-mono text-[10px] text-[#c2c6d6]">{bar.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 2: Response Time Trend Line Chart */}
        <div className="bg-[#0d1c2d] border border-[#273647] rounded-lg p-4 flex flex-col gap-4">
          <h3 className="font-mono text-xs font-bold text-[#d4e4fa] uppercase tracking-wider">
            Response Time Trend (7D)
          </h3>
          <div className="h-52 w-full relative chart-grid rounded bg-[#051424] border border-[#1c2b3c] overflow-hidden p-2">
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
              <path
                d="M0,70 L20,65 L40,40 L60,50 L80,30 L100,20"
                fill="none"
                stroke="#4edea3"
                strokeWidth="2.5"
                className="shadow-[0_0_10px_#4edea3]"
              />
              <circle cx="20" cy="65" r="3" fill="#4edea3" />
              <circle cx="40" cy="40" r="3" fill="#4edea3" />
              <circle cx="60" cy="50" r="3" fill="#4edea3" />
              <circle cx="80" cy="30" r="3" fill="#4edea3" />
              <circle cx="100" cy="20" r="3" fill="#4edea3" />
            </svg>
            <div className="absolute bottom-2 left-2 text-[10px] text-[#8c909f] font-mono">Day 1</div>
            <div className="absolute bottom-2 right-2 text-[10px] text-[#8c909f] font-mono">Day 7</div>
          </div>
        </div>

        {/* Chart 3: Utilization by Zone */}
        <div className="bg-[#0d1c2d] border border-[#273647] rounded-lg p-4 flex flex-col gap-4">
          <h3 className="font-mono text-xs font-bold text-[#d4e4fa] uppercase tracking-wider">
            Zone Operational Density
          </h3>
          <div className="space-y-3 bg-[#051424] p-4 rounded border border-[#1c2b3c]">
            {[
              { zone: 'Z-01 ALPHA', pct: 45, color: 'bg-[#3b82f6]' },
              { zone: 'Z-02 BRAVO', pct: 78, color: 'bg-[#f59e0b]' },
              { zone: 'Z-03 CHARLIE', pct: 92, color: 'bg-[#ef4444]' },
              { zone: 'Z-04 DELTA', pct: 22, color: 'bg-[#4edea3]' }
            ].map((z, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between font-mono text-xs text-[#c2c6d6]">
                  <span>{z.zone}</span>
                  <span className="font-bold">{z.pct}%</span>
                </div>
                <div className="w-full bg-[#1c2b3c] h-2 rounded-full overflow-hidden">
                  <div className={`h-full ${z.color}`} style={{ width: `${z.pct}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 4: Resolution Status Breakdown */}
        <div className="bg-[#0d1c2d] border border-[#273647] rounded-lg p-4 flex flex-col gap-4">
          <h3 className="font-mono text-xs font-bold text-[#d4e4fa] uppercase tracking-wider">
            Incident Status Resolution Stack
          </h3>
          <div className="bg-[#051424] p-4 rounded border border-[#1c2b3c] space-y-4">
            <div className="flex h-8 rounded overflow-hidden">
              <div className="bg-[#4edea3] h-full flex items-center justify-center font-mono text-[10px] text-black font-bold" style={{ width: '65%' }}>
                RESOLVED 65%
              </div>
              <div className="bg-[#3b82f6] h-full flex items-center justify-center font-mono text-[10px] text-white font-bold" style={{ width: '20%' }}>
                20%
              </div>
              <div className="bg-[#ef4444] h-full flex items-center justify-center font-mono text-[10px] text-white font-bold" style={{ width: '15%' }}>
                15%
              </div>
            </div>

            <div className="flex justify-between text-xs font-mono text-[#8c909f] pt-2">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-[#4edea3] rounded-sm"></span> Resolved (811)</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-[#3b82f6] rounded-sm"></span> In Progress (250)</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-[#ef4444] rounded-sm"></span> Active (187)</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
