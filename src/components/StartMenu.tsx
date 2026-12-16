import { AppType } from '../types';
import { Terminal, FileText, Calculator, Info, Globe, Image, X } from 'lucide-react';

interface StartMenuProps {
  onOpenApp: (app: AppType) => void;
  onClose: () => void;
}

const apps: { app: AppType; icon: React.ReactNode; label: string; desc: string }[] = [
  { app: 'terminal', icon: <Terminal size={24} />, label: 'Terminal', desc: 'Command line interface' },
  { app: 'notepad', icon: <FileText size={24} />, label: 'Notepad', desc: 'Text editor' },
  { app: 'calculator', icon: <Calculator size={24} />, label: 'Calculator', desc: 'Math calculator' },
  { app: 'browser', icon: <Globe size={24} />, label: 'Browser', desc: 'Web browser' },
  { app: 'gallery', icon: <Image size={24} />, label: 'Gallery', desc: 'Image viewer' },
  { app: 'about', icon: <Info size={24} />, label: 'About', desc: 'System information' },
];

export default function StartMenu({ onOpenApp, onClose }: StartMenuProps) {
  return (
    <div className="absolute bottom-14 left-2 w-80 glass rounded-xl p-4 animate-slideUp z-[9998]">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-white font-semibold text-lg">Start</h2>
        <button onClick={onClose} className="text-white/50 hover:text-white transition-colors">
          <X size={18} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {apps.map(({ app, icon, label, desc }) => (
          <button
            key={app}
            onClick={() => onOpenApp(app)}
            className="flex flex-col items-center gap-1 p-3 rounded-lg hover:bg-white/10 transition-colors group"
          >
            <div className="text-white/70 group-hover:text-blue-400 transition-colors">
              {icon}
            </div>
            <span className="text-white/90 text-xs font-medium">{label}</span>
            <span className="text-white/40 text-[10px]">{desc}</span>
          </button>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-white/10">
        <div className="flex items-center gap-2 px-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <span className="text-white text-xs font-bold">AI</span>
          </div>
          <div>
            <p className="text-white/80 text-sm font-medium">AI Environment</p>
            <p className="text-white/40 text-xs">v1.0.0</p>
          </div>
        </div>
      </div>
    </div>
  );
}
