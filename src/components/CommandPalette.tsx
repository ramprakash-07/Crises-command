import React, { useState, useEffect } from 'react';
import { NavView, Incident } from '../types';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: NavView) => void;
  onOpenNewIncident: () => void;
  onToggleWarRoom: () => void;
  incidents: Incident[];
  onSelectIncident: (incident: Incident) => void;
}

interface CommandItem {
  id: string;
  category: 'Navigation' | 'Actions' | 'Recent Incidents';
  title: string;
  subtitle?: string;
  icon: string;
  iconColor?: string;
  shortcut?: string[];
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onOpenNewIncident,
  onToggleWarRoom,
  incidents,
  onSelectIncident
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Build command list
  const commands: CommandItem[] = [
    // Navigation
    {
      id: 'nav-dash',
      category: 'Navigation',
      title: 'Go to Dashboard',
      icon: 'dashboard',
      action: () => {
        onNavigate('dashboard');
        onClose();
      }
    },
    {
      id: 'nav-map',
      category: 'Navigation',
      title: 'Open Map View',
      icon: 'map',
      action: () => {
        onNavigate('map');
        onClose();
      }
    },
    {
      id: 'nav-[#incidents]',
      category: 'Navigation',
      title: 'View Active Incidents',
      icon: 'warning',
      action: () => {
        onNavigate('incidents');
        onClose();
      }
    },
    {
      id: 'nav-resources',
      category: 'Navigation',
      title: 'View Unit Resources',
      icon: 'inventory_2',
      action: () => {
        onNavigate('resources');
        onClose();
      }
    },
    {
      id: 'nav-analytics',
      category: 'Navigation',
      title: 'View System Analytics',
      icon: 'insights',
      action: () => {
        onNavigate('analytics');
        onClose();
      }
    },
    // Actions
    {
      id: 'act-new',
      category: 'Actions',
      title: 'Create New Incident',
      icon: 'add_alert',
      iconColor: 'text-[#4edea3]',
      shortcut: ['⌘', 'N'],
      action: () => {
        onClose();
        onOpenNewIncident();
      }
    },
    {
      id: 'act-warroom',
      category: 'Actions',
      title: 'Toggle War Room Feed',
      icon: 'video_camera_front',
      iconColor: 'text-[#4edea3]',
      shortcut: ['⌘', 'W'],
      action: () => {
        onClose();
        onToggleWarRoom();
      }
    },
    {
      id: 'act-export',
      category: 'Actions',
      title: 'Export Situation Report',
      icon: 'file_download',
      iconColor: 'text-[#4edea3]',
      action: () => {
        alert('Exporting Situation Report PDF/JSON...');
        onClose();
      }
    },
    // Recent Incidents
    ...incidents.slice(0, 4).map((inc) => ({
      id: `inc-${inc.id}`,
      category: 'Recent Incidents' as const,
      title: `${inc.id}: ${inc.title}`,
      subtitle: `Severity: ${inc.severity >= 80 ? 'Critical' : 'Warning'} • Updated ${inc.reportedTime}`,
      icon: inc.severity >= 80 ? 'error' : 'pending',
      iconColor: inc.severity >= 80 ? 'text-[#ef4444]' : 'text-[#f59e0b]',
      action: () => {
        onSelectIncident(inc);
        onClose();
      }
    }))
  ];

  // Filter commands
  const filteredCommands = commands.filter((cmd) => {
    const text = (cmd.title + ' ' + (cmd.subtitle || '') + ' ' + cmd.category).toLowerCase();
    return text.includes(searchTerm.toLowerCase());
  });

  // Handle keyboard shortcuts (Cmd+K) & Navigation within modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else setSearchTerm('');
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      } else if (isOpen) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSelectedIndex((prev) => (prev + 1) % (filteredCommands.length || 1));
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % (filteredCommands.length || 1));
        } else if (e.key === 'Enter' && filteredCommands[selectedIndex]) {
          e.preventDefault();
          filteredCommands[selectedIndex].action();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, filteredCommands]);

  if (!isOpen) return null;

  // Group by category
  const categories = Array.from(new Set(filteredCommands.map((c) => c.category)));

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 md:pt-32 bg-[#010f1f]/80 backdrop-blur-md transition-opacity duration-200 p-4">
      <div className="w-full max-w-[620px] bg-[#0f1420] border border-[#273647] rounded-xl shadow-[0_0_25px_rgba(77,142,255,0.2)] overflow-hidden flex flex-col transform transition-transform duration-200">
        
        {/* Search Header */}
        <div className="relative flex items-center px-4 py-4 border-b border-[#273647] bg-[#0a0e17]">
          <span className="material-symbols-outlined text-[#8c909f] text-2xl absolute left-4 pointer-events-none">
            search
          </span>
          <input
            autoFocus
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Type a command or search..."
            className="w-full bg-transparent border-none outline-none text-[#d4e4fa] font-mono text-lg pl-10 pr-16 py-1 focus:ring-0 placeholder-[#424754]"
          />
          <button
            onClick={onClose}
            className="absolute right-4 font-mono text-xs text-[#8c909f] hover:text-[#d4e4fa] bg-[#1c2b3c] border border-[#424754] px-2 py-1 rounded cursor-pointer"
          >
            ESC
          </button>
        </div>

        {/* Command List */}
        <div className="max-h-[420px] overflow-y-auto py-2 flex flex-col gap-3">
          {filteredCommands.length === 0 ? (
            <div className="p-8 text-center text-[#8c909f] font-mono text-sm">
              No matching commands or incidents found for "{searchTerm}"
            </div>
          ) : (
            categories.map((cat) => {
              const catItems = filteredCommands.filter((c) => c.category === cat);
              return (
                <div key={cat} className="px-2">
                  <div
                    className={`px-4 py-1.5 font-mono text-[11px] font-bold tracking-widest uppercase mb-1 ${
                      cat === 'Navigation'
                        ? 'text-[#adc6ff]'
                        : cat === 'Actions'
                        ? 'text-[#4edea3]'
                        : 'text-[#ffb4ab]'
                    }`}
                  >
                    {cat}
                  </div>
                  <ul className="flex flex-col gap-1">
                    {catItems.map((cmd) => {
                      const itemIndex = filteredCommands.indexOf(cmd);
                      const isSelected = itemIndex === selectedIndex;
                      return (
                        <li key={cmd.id}>
                          <button
                            onClick={cmd.action}
                            onMouseEnter={() => setSelectedIndex(itemIndex)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-md text-left transition-colors cursor-pointer group ${
                              isSelected
                                ? 'bg-[#273647] text-[#d4e4fa] border-l-2 border-[#4d8eff]'
                                : 'hover:bg-[#1c2b3c] text-[#c2c6d6]'
                            }`}
                          >
                            <span
                              className={`material-symbols-outlined text-xl ${
                                cmd.iconColor || 'text-[#8c909f] group-hover:text-[#adc6ff]'
                              }`}
                            >
                              {cmd.icon}
                            </span>
                            <div className="flex-1 flex flex-col">
                              <span className="font-sans text-sm font-medium">{cmd.title}</span>
                              {cmd.subtitle && (
                                <span className="font-mono text-xs text-[#8c909f] mt-0.5">
                                  {cmd.subtitle}
                                </span>
                              )}
                            </div>
                            {cmd.shortcut && (
                              <div className="flex items-center gap-1 font-mono text-xs text-[#8c909f]">
                                {cmd.shortcut.map((key, i) => (
                                  <span
                                    key={i}
                                    className="bg-[#1c2b3c] border border-[#424754] px-1.5 py-0.5 rounded text-[10px]"
                                  >
                                    {key}
                                  </span>
                                ))}
                              </div>
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="bg-[#051424] border-t border-[#273647] px-4 py-2.5 flex items-center justify-between font-mono text-xs text-[#8c909f]">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <span className="bg-[#1c2b3c] border border-[#424754] px-1 py-0.5 rounded text-[10px]">↑</span>
              <span className="bg-[#1c2b3c] border border-[#424754] px-1 py-0.5 rounded text-[10px]">↓</span>
              <span className="ml-1">Navigate</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="bg-[#1c2b3c] border border-[#424754] px-1.5 py-0.5 rounded text-[10px]">↵</span>
              <span className="ml-1">Select</span>
            </div>
          </div>
          <div>CRISIS COMMAND v4.2.9</div>
        </div>

      </div>
    </div>
  );
};
