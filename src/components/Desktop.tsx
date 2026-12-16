import { AppType } from '../types';
import { Terminal, FileText, Calculator, Info, Globe, Image } from 'lucide-react';

interface DesktopProps {
  onOpenApp: (app: AppType) => void;
}

const desktopApps: { app: AppType; icon: React.ReactNode; label: string }[] = [
  { app: 'terminal', icon: <Terminal size={32} />, label: 'Terminal' },
  { app: 'notepad', icon: <FileText size={32} />, label: 'Notepad' },
  { app: 'calculator', icon: <Calculator size={32} />, label: 'Calculator' },
  { app: 'browser', icon: <Globe size={32} />, label: 'Browser' },
  { app: 'gallery', icon: <Image size={32} />, label: 'Gallery' },
  { app: 'about', icon: <Info size={32} />, label: 'About' },
];

export default function Desktop({ onOpenApp }: DesktopProps) {
  return (
    <div className="absolute inset-0 p-6 grid grid-cols-1 gap-2 content-start">
      {desktopApps.map(({ app, icon, label }) => (
        <button
          key={app}
          onDoubleClick={() => onOpenApp(app)}
          className="flex flex-col items-center justify-center w-20 h-20 rounded-lg hover:bg-white/10 transition-colors group"
        >
          <div className="text-white/80 group-hover:text-white transition-colors mb-1">
            {icon}
          </div>
          <span className="text-white/80 group-hover:text-white text-xs text-center leading-tight">
            {label}
          </span>
        </button>
      ))}
    </div>
  );
}
