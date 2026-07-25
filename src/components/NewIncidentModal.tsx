import React, { useState } from 'react';
import { Incident, IncidentType } from '../types';

interface NewIncidentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (newIncident: Omit<Incident, 'id' | 'reportedTime' | 'timeline'>) => void;
}

export const NewIncidentModal: React.FC<NewIncidentModalProps> = ({
  isOpen,
  onClose,
  onSubmit
}) => {
  const [title, setTitle] = useState('');
  const [type, setType] = useState<IncidentType>('Industrial Fire');
  const [location, setLocation] = useState('');
  const [zone, setZone] = useState('Z-03');
  const [severity, setSeverity] = useState(75);
  const [affectedPeople, setAffectedPeople] = useState(150);
  const [description, setDescription] = useState('');
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !location) return;

    setIsGeneratingAI(true);

    let aiActions = [
      `> DISPATCH FIRST RESPONDERS TO ${location.toUpperCase()}.`,
      `> ESTABLISH CONTROL PERIMETER IN ZONE ${zone}.`,
      `> ISSUE LOCALIZED EMERGENCY BROADCAST.`
    ];

    try {
      // Call server route for Gemini generated protocol if available
      const res = await fetch('/api/ai/protocol', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, type, location, zone, severity, description })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.recommendedActions && data.recommendedActions.length > 0) {
          aiActions = data.recommendedActions;
        }
      }
    } catch (err) {
      console.warn('Fallback to local protocol generator:', err);
    } finally {
      setIsGeneratingAI(false);
    }

    // Assign randomized map coordinates inside selected zone
    const x = Math.floor(Math.random() * 60) + 20;
    const y = Math.floor(Math.random() * 60) + 20;

    onSubmit({
      type,
      title: title || `${type} in ${zone}`,
      location,
      zone,
      status: 'ACTIVE',
      severity,
      affectedPeople,
      description: description || `Reported ${type} incident at ${location}. Emergency units dispatching.`,
      coordinates: { x, y },
      aiSuggestedAction: aiActions
    });

    // Reset form
    setTitle('');
    setLocation('');
    setDescription('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#010f1f]/80 backdrop-blur-md">
      <div className="w-full max-w-xl bg-[#0f1420] border border-[#273647] rounded-xl shadow-[0_0_30px_rgba(239,68,68,0.3)] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-[#273647] bg-[#0a0e17] flex justify-between items-center relative">
          <div className="absolute top-0 left-0 right-0 h-1 bg-[#ef4444]"></div>
          <div className="flex items-center gap-2 text-[#ffb4ab]">
            <span className="material-symbols-outlined">add_alert</span>
            <h2 className="font-mono text-base font-bold uppercase tracking-wider">
              NEW INCIDENT DISPATCH
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-[#8c909f] hover:text-[#d4e4fa] p-1 rounded cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4 max-h-[80vh] overflow-y-auto">
          {/* Title */}
          <div>
            <label className="block font-mono text-xs text-[#c2c6d6] mb-1 uppercase">
              Incident Summary / Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Chemical Storage Leak - Sector 4"
              className="w-full bg-[#051424] border border-[#273647] rounded px-3 py-2 text-sm text-[#d4e4fa] focus:border-[#4d8eff] focus:outline-none"
            />
          </div>

          {/* Type & Zone Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-xs text-[#c2c6d6] mb-1 uppercase">
                Type Category
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as IncidentType)}
                className="w-full bg-[#051424] border border-[#273647] rounded px-3 py-2 text-sm text-[#d4e4fa] focus:border-[#4d8eff] focus:outline-none"
              >
                <option value="Industrial Fire">Industrial Fire</option>
                <option value="Flash Flood">Flash Flood</option>
                <option value="Minor Medical">Minor Medical</option>
                <option value="Facility Breach">Facility Breach</option>
                <option value="Power Grid Instability">Power Grid Instability</option>
                <option value="Comms Relay Offline">Comms Relay Offline</option>
                <option value="Mass Casualty Incident">Mass Casualty Incident</option>
                <option value="Cyber Security Breach">Cyber Security Breach</option>
                <option value="Chemical Leak">Chemical Leak</option>
              </select>
            </div>

            <div>
              <label className="block font-mono text-xs text-[#c2c6d6] mb-1 uppercase">
                Target Zone
              </label>
              <select
                value={zone}
                onChange={(e) => setZone(e.target.value)}
                className="w-full bg-[#051424] border border-[#273647] rounded px-3 py-2 text-sm text-[#d4e4fa] focus:border-[#4d8eff] focus:outline-none"
              >
                <option value="Z-01">Z-01 Alpha</option>
                <option value="Z-02">Z-02 Bravo</option>
                <option value="Z-03">Z-03 Charlie</option>
                <option value="Z-04">Z-04 Delta</option>
              </select>
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block font-mono text-xs text-[#c2c6d6] mb-1 uppercase">
              Specific Location / Address *
            </label>
            <input
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Industrial Corridor B, Building 4"
              className="w-full bg-[#051424] border border-[#273647] rounded px-3 py-2 text-sm text-[#d4e4fa] focus:border-[#4d8eff] focus:outline-none"
            />
          </div>

          {/* Severity & Affected Slider */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#0a0e17] p-3 rounded border border-[#1e293b]">
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="font-mono text-xs text-[#c2c6d6] uppercase">Severity Index</label>
                <span className={`font-mono text-xs font-bold ${severity >= 80 ? 'text-[#ef4444]' : 'text-[#f59e0b]'}`}>
                  {severity} / 100
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                value={severity}
                onChange={(e) => setSeverity(Number(e.target.value))}
                className="w-full accent-[#ef4444] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="font-mono text-xs text-[#c2c6d6] uppercase">Est. Affected People</label>
                <span className="font-mono text-xs font-bold text-[#adc6ff]">
                  {affectedPeople}
                </span>
              </div>
              <input
                type="number"
                min="0"
                value={affectedPeople}
                onChange={(e) => setAffectedPeople(Number(e.target.value))}
                className="w-full bg-[#051424] border border-[#273647] rounded px-2 py-1 text-sm text-[#d4e4fa] focus:border-[#4d8eff]"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block font-mono text-xs text-[#c2c6d6] mb-1 uppercase">
              Detailed Description / Tactical Field Notes
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide situational details, hazardous materials, or entry route warnings..."
              className="w-full bg-[#051424] border border-[#273647] rounded px-3 py-2 text-sm text-[#d4e4fa] focus:border-[#4d8eff] focus:outline-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2 border-t border-[#273647] mt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-[#1c2b3c] hover:bg-[#273647] text-[#c2c6d6] font-mono text-xs py-2.5 rounded transition-colors cursor-pointer uppercase"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isGeneratingAI}
              className="flex-1 bg-[#ef4444] hover:bg-[#dc2626] text-white font-mono text-xs font-bold py-2.5 rounded transition-colors shadow-[0_0_12px_rgba(239,68,68,0.4)] cursor-pointer flex items-center justify-center gap-2 uppercase"
            >
              {isGeneratingAI ? (
                <>
                  <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin"></span>
                  <span>AI EVALUATING...</span>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-base">emergency</span>
                  <span>BROADCAST INCIDENT</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
