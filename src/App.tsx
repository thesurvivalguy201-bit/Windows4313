import { useState, useCallback } from 'react';
import Desktop from './components/Desktop';
import Taskbar from './components/Taskbar';
import Window from './components/Window';
import StartMenu from './components/StartMenu';
import { AppType, WindowState } from './types';

export default function App() {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [nextZIndex, setNextZIndex] = useState(100);

  const openApp = useCallback((app: AppType) => {
    const existingWindow = windows.find(w => w.app === app);
    if (existingWindow) {
      focusWindow(existingWindow.id);
      return;
    }

    const newWindow: WindowState = {
      id: `${app}-${Date.now()}`,
      app,
      title: getAppTitle(app),
      x: 100 + Math.random() * 200,
      y: 50 + Math.random() * 100,
      width: getAppWidth(app),
      height: getAppHeight(app),
      zIndex: nextZIndex,
      minimized: false,
      maximized: false,
    };

    setWindows(prev => [...prev, newWindow]);
    setActiveWindowId(newWindow.id);
    setNextZIndex(prev => prev + 1);
    setStartMenuOpen(false);
  }, [windows, nextZIndex]);

  const closeWindow = useCallback((id: string) => {
    setWindows(prev => prev.filter(w => w.id !== id));
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  }, [activeWindowId]);

  const focusWindow = useCallback((id: string) => {
    setWindows(prev => prev.map(w =>
      w.id === id ? { ...w, zIndex: nextZIndex, minimized: false } : w
    ));
    setActiveWindowId(id);
    setNextZIndex(prev => prev + 1);
  }, [nextZIndex]);

  const minimizeWindow = useCallback((id: string) => {
    setWindows(prev => prev.map(w =>
      w.id === id ? { ...w, minimized: true } : w
    ));
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  }, [activeWindowId]);

  const toggleMaximize = useCallback((id: string) => {
    setWindows(prev => prev.map(w =>
      w.id === id ? { ...w, maximized: !w.maximized } : w
    ));
  }, []);

  const updateWindowPosition = useCallback((id: string, x: number, y: number) => {
    setWindows(prev => prev.map((w: WindowState) =>
      w.id === id ? { ...w, x, y } : w
    ));
  }, []);

  return (
    <div className="desktop-bg h-screen w-screen overflow-hidden relative flex flex-col">
      {/* Desktop Area */}
      <div className="flex-1 relative" onClick={() => setStartMenuOpen(false)}>
        <Desktop onOpenApp={openApp} />

        {/* Windows */}
        {windows.map(window => (
          <Window
            key={window.id}
            window={window}
            isActive={activeWindowId === window.id}
            onFocus={() => focusWindow(window.id)}
            onClose={() => closeWindow(window.id)}
            onMinimize={() => minimizeWindow(window.id)}
            onMaximize={() => toggleMaximize(window.id)}
            onMove={(x, y) => updateWindowPosition(window.id, x, y)}
          />
        ))}
      </div>

      {/* Start Menu */}
      {startMenuOpen && (
        <StartMenu onOpenApp={openApp} onClose={() => setStartMenuOpen(false)} />
      )}

      {/* Taskbar */}
      <Taskbar
        windows={windows}
        activeWindowId={activeWindowId}
        startMenuOpen={startMenuOpen}
        onToggleStartMenu={() => setStartMenuOpen(!startMenuOpen)}
        onFocusWindow={focusWindow}
        onMinimizeWindow={minimizeWindow}
      />
    </div>
  );
}

function getAppTitle(app: AppType): string {
  const titles: Record<AppType, string> = {
    terminal: 'Terminal',
    notepad: 'Notepad',
    calculator: 'Calculator',
    about: 'About This Environment',
    browser: 'Web Browser',
    gallery: 'Gallery',
  };
  return titles[app];
}

function getAppWidth(app: AppType): number {
  const widths: Record<AppType, number> = {
    terminal: 650,
    notepad: 550,
    calculator: 320,
    about: 500,
    browser: 800,
    gallery: 700,
  };
  return widths[app];
}

function getAppHeight(app: AppType): number {
  const heights: Record<AppType, number> = {
    terminal: 420,
    notepad: 450,
    calculator: 480,
    about: 400,
    browser: 550,
    gallery: 500,
  };
  return heights[app];
}
