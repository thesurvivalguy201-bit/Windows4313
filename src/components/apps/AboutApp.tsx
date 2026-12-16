import { Cpu, HardDrive, Monitor, Wifi, Zap } from 'lucide-react';

export default function AboutApp() {
  return (
    <div className="h-full bg-gray-900 p-6 overflow-y-auto">
      <div className="max-w-md mx-auto">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
            <span className="text-white text-3xl font-bold">AI</span>
          </div>
        </div>

        <h1 className="text-white text-xl font-bold text-center mb-1">AI Environment</h1>
        <p className="text-white/40 text-sm text-center mb-6">Version 1.0.0</p>

        {/* System Info */}
        <div className="space-y-3">
          <InfoRow icon={<Monitor size={16} />} label="Platform" value="Web Browser" />
          <InfoRow icon={<Cpu size={16} />} label="Engine" value="React 18 + TypeScript" />
          <InfoRow icon={<Zap size={16} />} label="Build Tool" value="Vite" />
          <InfoRow icon={<HardDrive size={16} />} label="Styling" value="Tailwind CSS" />
          <InfoRow icon={<Wifi size={16} />} label="Animations" value="Framer Motion" />
        </div>

        {/* Description */}
        <div className="mt-6 p-4 rounded-lg bg-white/5 border border-white/10">
          <p className="text-white/60 text-sm leading-relaxed">
            This is a custom-built virtual desktop environment created entirely from scratch. 
            It features draggable windows, a taskbar, start menu, and multiple built-in applications.
          </p>
          <p className="text-white/60 text-sm leading-relaxed mt-2">
            <strong className="text-white/80">Tips:</strong> Double-click desktop icons or use the Start menu to open apps. 
            Drag window title bars to move them. Try the terminal — type "help" for commands!
          </p>
        </div>

        {/* Features */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          {['Draggable Windows', 'Terminal CLI', 'Calculator', 'Notepad', 'Browser', 'Gallery'].map(feature => (
            <div key={feature} className="px-3 py-2 rounded-md bg-white/5 text-white/50 text-xs text-center">
              {feature}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/5">
      <div className="text-blue-400">{icon}</div>
      <span className="text-white/50 text-sm flex-1">{label}</span>
      <span className="text-white/80 text-sm">{value}</span>
    </div>
  );
}
