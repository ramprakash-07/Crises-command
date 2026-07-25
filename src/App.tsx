import React, { useState } from 'react';
import { NavView, Incident, AlertItem, ResourceUnit, ZoneCapacity } from './types';
import { INITIAL_INCIDENTS, INITIAL_ALERTS, INITIAL_RESOURCES, INITIAL_ZONES } from './data/mockData';
import { Sidebar } from './components/Sidebar';
import { TopAppBar } from './components/TopAppBar';
import { CommandPalette } from './components/CommandPalette';
import { BootSequence } from './components/BootSequence';
import { NewIncidentModal } from './components/NewIncidentModal';
import { IncidentDetailPanel } from './components/IncidentDetailPanel';

// Views
import { DashboardView } from './components/views/DashboardView';
import { IncidentsView } from './components/views/IncidentsView';
import { MapView } from './components/views/MapView';
import { ResourcesView } from './components/views/ResourcesView';
import { AnalyticsView } from './components/views/AnalyticsView';
import { UsersView } from './components/views/UsersView';
import { SettingsView } from './components/views/SettingsView';

export function App() {
  const [currentView, setCurrentView] = useState<NavView>('dashboard');
  const [incidents, setIncidents] = useState<Incident[]>(INITIAL_INCIDENTS);
  const [alerts, setAlerts] = useState<AlertItem[]>(INITIAL_ALERTS);
  const [resources, setResources] = useState<ResourceUnit[]>(INITIAL_RESOURCES);
  const [zones, setZones] = useState<ZoneCapacity[]>(INITIAL_ZONES);

  // Overlays / Modals State
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [showBootSequence, setShowBootSequence] = useState(false);
  const [isNewIncidentModalOpen, setIsNewIncidentModalOpen] = useState(false);
  const [isWarRoom, setIsWarRoom] = useState(false);

  // Action: Add new incident
  const handleCreateIncident = (newIncData: Omit<Incident, 'id' | 'reportedTime' | 'timeline'>) => {
    const newId = `INC-${Math.floor(1000 + Math.random() * 9000)}`;
    const newIncident: Incident = {
      ...newIncData,
      id: newId,
      reportedTime: 'JUST NOW',
      timeline: [
        { title: 'Reported', time: 'JUST NOW', source: 'Manual Dispatch', status: 'completed' },
        { title: 'AI Protocol Generated', time: 'JUST NOW', source: 'Gemini Engine', status: 'completed' },
        { title: 'Units Dispatching', time: 'Pending', source: 'Central Command', status: 'active' }
      ]
    };

    setIncidents((prev) => [newIncident, ...prev]);

    // Also add to alert feed
    const newAlert: AlertItem = {
      id: `ALT-${Math.floor(100 + Math.random() * 900)}`,
      title: `${newIncident.type} - ${newIncident.zone}`,
      severity: newIncident.severity >= 80 ? 'critical' : newIncident.severity >= 40 ? 'warning' : 'info',
      location: newIncident.location,
      timeAgo: 'JUST NOW',
      icon: 'emergency'
    };
    setAlerts((prev) => [newAlert, ...prev]);

    // Select the new incident immediately to show details
    setSelectedIncident(newIncident);
  };

  // Action: Execute Protocol
  const handleExecuteProtocol = (incidentId: string) => {
    setIncidents((prev) =>
      prev.map((inc) => {
        if (inc.id === incidentId) {
          return {
            ...inc,
            status: 'IN PROGRESS',
            timeline: [
              ...inc.timeline,
              {
                title: 'Tactical Protocol Executed',
                time: 'JUST NOW',
                source: 'Command Officer',
                status: 'completed'
              }
            ]
          };
        }
        return inc;
      })
    );

    if (selectedIncident && selectedIncident.id === incidentId) {
      setSelectedIncident((prev) =>
        prev
          ? {
              ...prev,
              status: 'IN PROGRESS',
              timeline: [
                ...prev.timeline,
                {
                  title: 'Tactical Protocol Executed',
                  time: 'JUST NOW',
                  source: 'Command Officer',
                  status: 'completed'
                }
              ]
            }
          : null
      );
    }
  };

  // Action: Toggle Resource Unit Status
  const handleToggleUnitStatus = (unitId: string) => {
    setResources((prev) =>
      prev.map((unit) => {
        if (unit.id === unitId) {
          return {
            ...unit,
            status: unit.status === 'DEPLOYED' ? 'AVAILABLE' : 'DEPLOYED'
          };
        }
        return unit;
      })
    );
  };

  // Action: Authorize Resource Reallocation for Zone 3
  const handleAuthorizeReallocation = () => {
    setZones((prev) =>
      prev.map((z) => {
        if (z.id === 'Z-03') return { ...z, utilizationPct: 68, status: 'normal' };
        if (z.id === 'Z-01') return { ...z, utilizationPct: 58 };
        return z;
      })
    );

    setResources((prev) =>
      prev.map((r) => {
        if (r.id === 'FIRE-12') return { ...r, zone: 'Z-03', status: 'DEPLOYED' };
        return r;
      })
    );
  };

  const activeCount = incidents.filter((i) => i.status !== 'RESOLVED').length;

  return (
    <div className={`min-h-screen bg-[#051424] text-[#d4e4fa] flex flex-col font-sans select-none overflow-x-hidden ${isWarRoom ? 'war-room-mode' : ''}`}>
      
      {/* Boot Terminal Screen Overlay */}
      {showBootSequence && (
        <BootSequence onComplete={() => setShowBootSequence(false)} />
      )}

      {/* Main Layout */}
      <div className="flex flex-1 relative min-h-screen">
        
        {/* Left Navigation Sidebar */}
        <Sidebar
          currentView={currentView}
          onNavigate={(view) => {
            setCurrentView(view);
            setSelectedIncident(null);
          }}
          onOpenNewIncident={() => setIsNewIncidentModalOpen(true)}
          isWarRoom={isWarRoom}
        />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 md:ml-20 xl:ml-64 transition-all duration-300">
          
          {/* Header */}
          <TopAppBar
            currentView={currentView}
            onNavigate={(view) => {
              setCurrentView(view);
              setSelectedIncident(null);
            }}
            onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
            onOpenBootSequence={() => setShowBootSequence(true)}
            activeIncidentsCount={activeCount}
          />

          {/* Current View Screen */}
          <main className="flex-1 flex flex-col min-h-0 relative">
            {currentView === 'dashboard' && (
              <DashboardView
                incidents={incidents}
                alerts={alerts}
                onSelectIncident={(inc) => setSelectedIncident(inc)}
                onNavigateToMap={() => setCurrentView('map')}
              />
            )}

            {currentView === 'incidents' && (
              <IncidentsView
                incidents={incidents}
                selectedIncident={selectedIncident}
                onSelectIncident={(inc) => setSelectedIncident(inc)}
              />
            )}

            {currentView === 'map' && (
              <MapView
                incidents={incidents}
                onSelectIncident={(inc) => setSelectedIncident(inc)}
                isWarRoom={isWarRoom}
                onToggleWarRoom={() => setIsWarRoom((prev) => !prev)}
              />
            )}

            {currentView === 'resources' && (
              <ResourcesView
                resources={resources}
                zones={zones}
                onToggleUnitStatus={handleToggleUnitStatus}
                onAuthorizeReallocation={handleAuthorizeReallocation}
              />
            )}

            {currentView === 'analytics' && <AnalyticsView />}

            {currentView === 'users' && <UsersView />}

            {currentView === 'settings' && (
              <SettingsView onOpenBootSequence={() => setShowBootSequence(true)} />
            )}
          </main>
        </div>

        {/* Slide-In Incident Details Panel */}
        <IncidentDetailPanel
          incident={selectedIncident}
          onClose={() => setSelectedIncident(null)}
          onExecuteProtocol={handleExecuteProtocol}
        />
      </div>

      {/* Command Palette (Cmd+K) Overlay */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onNavigate={(view) => {
          setCurrentView(view);
          setSelectedIncident(null);
        }}
        onOpenNewIncident={() => setIsNewIncidentModalOpen(true)}
        onToggleWarRoom={() => setIsWarRoom((prev) => !prev)}
        incidents={incidents}
        onSelectIncident={(inc) => setSelectedIncident(inc)}
      />

      {/* New Incident Submission Modal */}
      <NewIncidentModal
        isOpen={isNewIncidentModalOpen}
        onClose={() => setIsNewIncidentModalOpen(false)}
        onSubmit={handleCreateIncident}
      />
    </div>
  );
}

export default App;
