import React from 'react';

export const UsersView: React.FC = () => {
  const users = [
    { id: 'USR-01', name: 'Command Lead Vance', role: 'TACTICAL DISPATCHER', sector: 'Sector 7 HQ', status: 'ACTIVE' },
    { id: 'USR-02', name: 'Captain Sarah Chen', role: 'FIELD OPERATOR LEAD', sector: 'Zone 3 Hazmat', status: 'ON SCENE' },
    { id: 'USR-03', name: 'Dr. Marcus Brody', role: 'MEDICAL DISPATCH CHIEF', sector: 'Zone 1 Med Hub', status: 'ACTIVE' },
    { id: 'USR-04', name: 'Eng. Alex Rivera', role: 'GRID SCADA LEAD', sector: 'Substation Alpha', status: 'STANDBY' }
  ];

  return (
    <div className="flex-1 flex flex-col h-full overflow-y-auto bg-[#051424] p-4 md:p-6 pb-20 md:pb-6 space-y-6">
      <div className="flex justify-between items-center border-b border-[#273647] pb-4">
        <div>
          <h1 className="font-bold text-2xl md:text-3xl text-[#d4e4fa] m-0">Personnel Directory</h1>
          <p className="text-[#c2c6d6] text-xs font-mono mt-1">
            Active command personnel & field operational dispatchers
          </p>
        </div>
      </div>

      <div className="bg-[#0d1c2d] border border-[#273647] rounded-lg overflow-hidden">
        <div className="grid grid-cols-12 p-3 bg-[#0a0e17] font-mono text-xs text-[#8c909f] border-b border-[#273647]">
          <div className="col-span-3">NAME & ID</div>
          <div className="col-span-4">ROLE</div>
          <div className="col-span-3">ASSIGNMENT SECTOR</div>
          <div className="col-span-2 text-right">STATUS</div>
        </div>

        <div className="divide-y divide-[#1c2b3c]">
          {users.map((u) => (
            <div key={u.id} className="grid grid-cols-12 p-4 items-center hover:bg-[#122131] transition-colors">
              <div className="col-span-3 flex flex-col">
                <span className="font-bold text-sm text-[#d4e4fa]">{u.name}</span>
                <span className="font-mono text-xs text-[#8c909f]">{u.id}</span>
              </div>
              <div className="col-span-4 font-mono text-xs text-[#adc6ff]">{u.role}</div>
              <div className="col-span-3 font-sans text-xs text-[#c2c6d6]">{u.sector}</div>
              <div className="col-span-2 text-right font-mono text-xs font-bold text-[#4edea3]">
                <span className="bg-[#4edea3]/10 border border-[#4edea3]/30 px-2 py-0.5 rounded">
                  {u.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
