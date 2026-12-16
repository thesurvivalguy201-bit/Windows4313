import { useState, useRef, useCallback } from 'react';
import { WindowState } from '../types';
import { X, Minus, Square } from 'lucide-react';
import TerminalApp from './apps/TerminalApp';
import NotepadApp from './apps/NotepadApp';
import CalculatorApp from './apps/CalculatorApp';
import AboutApp from './apps/AboutApp';
import BrowserApp from './apps/BrowserApp';
import GalleryApp from './apps/GalleryApp';

interface WindowProps {
  window: WindowState;
  isActive: boolean;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onMove: (x: number, y: number) => void;
}

export default function Window({
  window: win,
  isActive,
  onFocus,
  onClose,
  onMinimize,
  onMaximize,
  onMove,
}: WindowProps) {
  const [isDragging, setIsDragging] = useState(false);
  const dragOffset = useRef({ x: 0, y: 0 });

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (win.maximized) return;
    setIsDragging(true);
    dragOffset.current = {
      x: e.clientX - win.x,
      y: e.clientY - win.y,
    };
    onFocus();

    const handleMouseMove = (e: MouseEvent) => {
      const newX = Math.max(0, e.clientX - dragOffset.current.x);
      const newY = Math.max(0, e.clientY - dragOffset.current.y);
      onMove(newX, newY);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  }, [win.x, win.y, win.maximized, onFocus, onMove]);

  if (win.minimized) return null;

  const style = win.maximized
    ? { top: 0, left: 0, width: '100%', height: '100%', zIndex: win.zIndex }
    : { top: win.y, left: win.x, width: win.width, height: win.height, zIndex: win.zIndex };

  const renderContent = () => {
    switch (win.app) {
      case 'terminal': return <TerminalApp />;
      case 'notepad': return <NotepadApp />;
      case 'calculator': return <CalculatorApp />;
      case 'about': return <AboutApp />;
      case 'browser': return <BrowserApp />;
      case 'gallery': return <GalleryApp />;
      default: return null;
    }
  };

  return (
    <div
      className={`absolute flex flex-col rounded-lg overflow-hidden window-shadow animate-fadeIn ${
        win.maximized ? '' : 'resize'
      } ${isActive ? 'ring-1 ring-white/20' : 'opacity-95'}`}
      style={style}
      onMouseDown={onFocus}
    >
      {/* Title Bar */}
      <div
        className={`h-9 flex items-center justify-between px-3 shrink-0 cursor-default ${
          isActive
            ? 'bg-gradient-to-r from-gray-800/95 to-gray-900/95'
            : 'bg-gray-800/80'
        }`}
        onMouseDown={handleMouseDown}
      >
        <span className="text-white/80 text-sm font-medium truncate select-none">
          {win.title}
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={(e) => { e.stopPropagation(); onMinimize(); }}
            className="w-6 h-6 flex items-center justify-center rounded hover:bg-white/10 text-white/60 hover:text-white transition-colors"
          >
            <Minus size={14} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onMaximize(); }}
            className="w-6 h-6 flex items-center justify-center rounded hover:bg-white/10 text-white/60 hover:text-white transition-colors"
          >
            <Square size={12} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            className="w-6 h-6 flex items-center justify-center rounded hover:bg-red-500/80 text-white/60 hover:text-white transition-colors"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 bg-gray-900/95 overflow-hidden">
        {renderContent()}
      </div>
    </div>
  );
}
