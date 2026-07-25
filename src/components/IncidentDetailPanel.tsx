import React, { useState } from 'react';
import { Incident } from '../types';

interface IncidentDetailPanelProps {
  incident: Incident | null;
  onClose: () => void;
  onExecuteProtocol: (incidentId: string) => void;
}

export const IncidentDetailPanel: React.FC<IncidentDetailPanelProps> = ({
  incident,
  onClose,
  onExecuteProtocol
}) => {
  const [isDossierOpen, setIsDossierOpen] = useState(false);
  const [executed, setExecuted] = useState(false);

  if (!incident) return null;

  const handleExecute = () => {
    setExecuted(true);
    onExecuteProtocol(incident.id);
    setTimeout(() => {
      setExecuted(false);
    }, 2500);
  };

  return (
    <>
      {/* Slide-in Panel */}
      <div className="fixed inset-y-0 right-0 w-full md:w-96 bg-[#0d1c2d] border-l border-[#273647] shadow-2xl flex flex-col z-40 transform translate-x-0 transition-transform duration-300">
        {/* Panel Header */}
        <div className="p-4 border-b border-[#273647] flex justify-between items-center bg-[#122131] relative">
          <div className="absolute bottom-0 left-0 h-0.5 bg-[#ef4444] w-full glow-red"></div>
          <div>
            <h2 className="font-mono text-lg font-bold text-[#d4e4fa] m-0">{incident.id}</h2>
            <p className="font-mono text-xs text-[#c2c6d6] uppercase mt-0.5">{incident.type}</p>
          </div>
          <button
            onClick={onClose}
            className="text-[#c2c6d6] hover:text-[#d4e4fa] transition-colors p-1 rounded cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Panel Content Body */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6">
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#122131] border border-[#273647] rounded p-3">
              <div className="font-mono text-[10px] text-[#c2c6d6] mb-1">SEVERITY</div>
              <div className="font-mono text-xl font-bold text-[#ef4444]">
                {incident.severity} / 100
              </div>
            </div>
            <div className="bg-[#122131] border border-[#273647] rounded p-3">
              <div className="font-mono text-[10px] text-[#c2c6d6] mb-1">AFFECTED</div>
              <div className="font-mono text-xl font-bold text-[#d4e4fa]">
                {incident.affectedPeople.toLocaleString()}
              </div>
            </div>
          </div>

          {/* AI Suggestion Card */}
          <div className="border border-[#4d8eff]/40 bg-[#4d8eff]/5 rounded-lg p-4 relative overflow-hidden">
            <div className="absolute top-2 right-2">
              <span className="material-symbols-outlined text-[#adc6ff] text-base opacity-60">
                smart_toy
              </span>
            </div>
            <h4 className="font-mono text-xs font-bold text-[#adc6ff] mb-2.5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#adc6ff] animate-ping"></span>
              <span>AI SUGGESTED ACTION</span>
            </h4>

            <div className="font-mono text-xs text-[#c2c6d6] leading-relaxed border-l-2 border-[#4d8eff] pl-3 py-1 space-y-1 bg-[#010f1f]/60 rounded-r p-2">
              {incident.aiSuggestedAction && incident.aiSuggestedAction.length > 0 ? (
                incident.aiSuggestedAction.map((action, i) => <div key={i}>{action}</div>)
              ) : (
                <>
                  <div>&gt; EVACUATE SECTORS 3,4,5 IMMEDIATE.</div>
                  <div>&gt; DISPATCH HAZMAT TEAM ALPHA.</div>
                  <div>&gt; REROUTE VENTILATION SYS-A.</div>
                </>
              )}
            </div>

            <button
              onClick={handleExecute}
              className={`mt-4 w-full border font-mono text-xs py-2 rounded transition-all cursor-pointer font-bold flex items-center justify-center gap-2 ${
                executed
                  ? 'bg-[#4edea3] text-[#003824] border-[#4edea3]'
                  : 'border-[#4d8eff]/60 text-[#adc6ff] hover:bg-[#4d8eff]/15'
              }`}
            >
              {executed ? (
                <>
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  <span>PROTOCOL EXECUTED!</span>
                </>
              ) : (
                <span>EXECUTE PROTOCOL</span>
              )}
            </button>
          </div>

          {/* Response Timeline */}
          <div>
            <h4 className="font-mono text-xs font-bold text-[#c2c6d6] mb-4 border-b border-[#273647] pb-2 uppercase tracking-wider">
              RESPONSE TIMELINE
            </h4>
            <div className="relative pl-6 space-y-5 before:absolute before:inset-y-0 before:left-[11px] before:w-[2px] before:bg-[#273647]">
              {incident.timeline && incident.timeline.length > 0 ? (
                incident.timeline.map((node, index) => (
                  <div key={index} className={`relative ${node.status === 'pending' ? 'opacity-50' : ''}`}>
                    <div className="absolute -left-6 w-6 h-6 bg-[#0d1c2d] rounded-full flex items-center justify-center">
                      <div
                        className={`w-2.5 h-2.5 rounded-full ${
                          node.status === 'completed'
                            ? index === 0
                              ? 'bg-[#ef4444] glow-red'
                              : 'bg-[#4d8eff]'
                            : node.status === 'active'
                            ? 'bg-[#f59e0b] animate-pulse'
                            : 'border-2 border-[#8c909f] bg-transparent'
                        }`}
                      ></div>
                    </div>
                    <div className="font-mono text-xs font-bold text-[#d4e4fa]">{node.title}</div>
                    <div className="font-mono text-[10px] text-[#8c909f]">
                      {node.time} - {node.source}
                    </div>
                  </div>
                ))
              ) : (
                <>
                  <div className="relative">
                    <div className="absolute -left-6 w-6 h-6 bg-[#0d1c2d] rounded-full flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#ef4444] glow-red"></div>
                    </div>
                    <div className="font-mono text-xs font-bold text-[#d4e4fa]">Reported</div>
                    <div className="font-mono text-[10px] text-[#8c909f]">10:14 AM - Auto-Sensor</div>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-6 w-6 h-6 bg-[#0d1c2d] rounded-full flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#4d8eff]"></div>
                    </div>
                    <div className="font-mono text-xs font-bold text-[#d4e4fa]">Units Deployed</div>
                    <div className="font-mono text-[10px] text-[#8c909f]">10:18 AM - Dispatcher 04</div>
                  </div>
                  <div className="relative opacity-50">
                    <div className="absolute -left-6 w-6 h-6 bg-[#0d1c2d] rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full border-2 border-[#8c909f]"></div>
                    </div>
                    <div className="font-mono text-xs font-bold text-[#d4e4fa]">On Scene</div>
                    <div className="font-mono text-[10px] text-[#8c909f]">Pending Arrival</div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Panel Footer */}
        <div className="p-4 border-t border-[#273647] bg-[#010f1f]">
          <button
            onClick={() => setIsDossierOpen(true)}
            className="w-full bg-[#051424] border border-[#424754] hover:border-[#adc6ff] text-[#d4e4fa] font-mono text-xs py-2.5 rounded transition-colors uppercase tracking-wider font-bold cursor-pointer"
          >
            VIEW FULL DOSSIER
          </button>
        </div>
      </div>

      {/* Full Dossier Modal */}
      {isDossierOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#010f1f]/85 backdrop-blur-md">
          <div className="w-full max-w-2xl bg-[#0f1420] border border-[#273647] rounded-xl shadow-2xl p-6 flex flex-col gap-4 font-mono text-xs">
            <div className="flex justify-between items-center border-b border-[#273647] pb-3">
              <div>
                <span className="text-[#ef4444] font-bold text-sm">DOSSIER: {incident.id}</span>
                <span className="text-[#8c909f] ml-3">LOCATION: {incident.location}</span>
              </div>
              <button
                onClick={() => setIsDossierOpen(false)}
                className="text-[#8c909f] hover:text-[#d4e4fa]"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="space-y-3 leading-relaxed text-[#d4e4fa]">
              <div className="bg-[#051424] p-3 rounded border border-[#1e293b]">
                <span className="text-[#adc6ff] font-bold block mb-1">INCIDENT OVERVIEW</span>
                <p className="text-xs text-[#c2c6d6] font-sans">{incident.description}</p>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-[#051424] p-3 rounded border border-[#1e293b]">
                  <span className="text-[#8c909f] text-[10px] block">SEVERITY</span>
                  <span className="text-[#ef4444] text-lg font-bold">{incident.severity}/100</span>
                </div>
                <div className="bg-[#051424] p-3 rounded border border-[#1e293b]">
                  <span className="text-[#8c909f] text-[10px] block">AFFECTED</span>
                  <span className="text-[#d4e4fa] text-lg font-bold">{incident.affectedPeople}</span>
                </div>
                <div className="bg-[#051424] p-3 rounded border border-[#1e293b]">
                  <span className="text-[#8c909f] text-[10px] block">STATUS</span>
                  <span className="text-[#4edea3] text-lg font-bold">{incident.status}</span>
                </div>
              </div>

              <div className="bg-[#051424] p-3 rounded border border-[#1e293b]">
                <span className="text-[#adc6ff] font-bold block mb-1">TACTICAL LOG</span>
                <ul className="list-disc list-inside space-y-1 text-[#c2c6d6]">
                  <li>Satellite Feed: Clear thermal signature detected at coords X:{incident.coordinates.x}% Y:{incident.coordinates.y}%.</li>
                  <li>Hazard Warning: Hazmat rating elevated. Perimeter containment active in {incident.zone}.</li>
                  <li>Command Directive: Immediate units priority routing active.</li>
                </ul>
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-[#273647]">
              <button
                onClick={() => setIsDossierOpen(false)}
                className="bg-[#3b82f6] text-white px-5 py-2 rounded font-bold hover:bg-[#2563eb]"
              >
                CLOSE DOSSIER
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
