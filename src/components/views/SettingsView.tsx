import React from 'react';

interface SettingsViewProps {
  onOpenBootSequence: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ onOpenBootSequence }) => {
  return (
    <div className="flex-1 flex flex-col h-full overflow-y-auto bg-[#051424] p-4 md:p-6 pb-20 md:pb-6 space-y-6">
      <div className="flex justify-between items-center border-b border-[#273647] pb-4">
        <div>
          <h1 className="font-bold text-2xl md:text-3xl text-[#d4e4fa] m-0">Command Settings</h1>
          <p className="text-[#c2c6d6] text-xs font-mono mt-1">
            System configuration, alerts setup, & diagnostic testing
          </p>
        </div>
      </div>

      <div className="max-w-3xl space-y-6">
        <div className="bg-[#0d1c2d] border border-[#273647] rounded-lg p-5 space-y-4">
          <h3 className="font-mono text-xs font-bold text-[#adc6ff] uppercase tracking-wider">
            Operational Controls
          </h3>

          <div className="flex items-center justify-between py-2 border-b border-[#1c2b3c]">
            <div>
              <div className="font-bold text-sm text-[#d4e4fa]">Satellite Telemetry Sync</div>
              <div className="text-xs text-[#8c909f]">Auto-refresh map overlay pins every 5 seconds</div>
            </div>
            <input type="checkbox" defaultChecked className="accent-[#4d8eff] w-4 h-4 cursor-pointer" />
          </div>

          <div className="flex items-center justify-between py-2 border-b border-[#1c2b3c]">
            <div>
              <div className="font-bold text-sm text-[#d4e4fa]">Critical Alert Audio Warning</div>
              <div className="text-xs text-[#8c909f]">Audible tone when severity index exceeds 80</div>
            </div>
            <input type="checkbox" defaultChecked className="accent-[#ef4444] w-4 h-4 cursor-pointer" />
          </div>

          <div className="flex items-center justify-between py-2">
            <div>
              <div className="font-bold text-sm text-[#d4e4fa]">AI Protocol Generation</div>
              <div className="text-xs text-[#8c909f]">Powered by Gemini AI for tactical evacuation routing</div>
            </div>
            <span className="font-mono text-xs text-[#4edea3] font-bold bg-[#4edea3]/10 px-2 py-1 rounded">
              ONLINE
            </span>
          </div>
        </div>

        <div className="bg-[#0d1c2d] border border-[#273647] rounded-lg p-5 space-y-4">
          <h3 className="font-mono text-xs font-bold text-[#adc6ff] uppercase tracking-wider">
            Diagnostics & Terminal
          </h3>
          <p className="text-xs text-[#c2c6d6]">
            Re-trigger the system boot sequence CRT initializer for command screen testing.
          </p>
          <button
            onClick={onOpenBootSequence}
            className="bg-[#1c2b3c] hover:bg-[#273647] border border-[#424754] text-[#d4e4fa] font-mono text-xs font-bold px-4 py-2.5 rounded flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">terminal</span>
            <span>LAUNCH BOOT TERMINAL</span>
          </button>
        </div>
      </div>
    </div>
  );
};
