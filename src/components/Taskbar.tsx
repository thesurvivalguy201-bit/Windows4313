import { WindowState } from '../types';
import { Terminal, FileText, Calculator, Info, Globe, Image } from 'lucide-react';

interface TaskbarProps {
  windows: WindowState[];
  activeWindowId: string | null;
  startMenuOpen: boolean;
  onToggleStartMenu: () => void;
  onFocusWindow: (id: string) => void;
  onMinimizeWindow: (id: string) => void;
}

function getAppIcon(app: string) {
  const icons: Record<string, React.ReactNode> = {
    terminal: <Terminal size={16} />,
    notepad: <FileText size={16} />,
    calculator: <Calculator size={16} />,
    about: <Info size={16} />,
    browser: <Globe size={16} />,
    gallery: <Image size={16} />,
  };
  return icons[app] || null;
}

export default function Taskbar({
  windows,
  activeWindowId,
  startMenuOpen,
  onToggleStartMenu,
  onFocusWindow,
  onMinimizeWindow,
}: TaskbarProps) {
  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const date = now.toLocaleDateString([], { month: 'short', day: 'numeric' });

  return (
    <div className="glass-dark h-12 flex items-center px-2 gap-1 relative z-[9999]">
      {/* Start Button */}
      <button
        onClick={(e) => { e.stopPropagation(); onToggleStartMenu(); }}
        className={`px-4 py-2 rounded-md text-white text-sm font-medium transition-all ${
          startMenuOpen ? 'bg-white/20' : 'hover:bg-white/10'
        }`}
      >
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gradient-to-br from-blue-400 to-purple-500 rounded-sm" />
          <span>Start</span>
        </div>
      </button>

      {/* Separator */}
      <div className="w-px h-6 bg-white/20 mx-1" />

      {/* Open Windows */}
      <div className="flex-1 flex items-center gap-1 overflow-x-auto">
        {windows.map(win => (
          <button
            key={win.id}
            onClick={() => {
              if (win.id === activeWindowId && !win.minimized) {
                onMinimizeWindow(win.id);
              } else {
                onFocusWindow(win.id);
              }
            }}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-white/80 text-sm transition-all max-w-[160px] truncate ${
              win.id === activeWindowId && !win.minimized
                ? 'bg-white/20 text-white'
                : 'hover:bg-white/10'
            }`}
          >
            {getAppIcon(win.app)}
            <span className="truncate">{win.title}</span>
          </button>
        ))}
      </div>

      {/* System Tray */}
      <div className="flex items-center gap-3 px-3 text-white/70 text-xs">
        <span>{date}</span>
        <span>{time}</span>
      </div>
    </div>
  );
}
