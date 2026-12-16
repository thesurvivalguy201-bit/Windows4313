import { useState, useRef, useEffect } from 'react';

interface HistoryEntry {
  type: 'input' | 'output';
  content: string;
}

export default function TerminalApp() {
  const [history, setHistory] = useState<HistoryEntry[]>([
    { type: 'output', content: 'Welcome to AI Environment Terminal v1.0' },
    { type: 'output', content: 'Type "help" for available commands.\n' },
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const processCommand = (cmd: string) => {
    const parts = cmd.trim().toLowerCase().split(' ');
    const command = parts[0];

    switch (command) {
      case 'help':
        return `Available commands:
  help     - Show this help message
  echo     - Print text
  date     - Show current date/time
  whoami   - Show current user
  ls       - List files
  cat      - Read a file
  clear    - Clear terminal
  neofetch - System info
  calc     - Simple calculator (e.g., calc 2+2)`;

      case 'echo':
        return parts.slice(1).join(' ') || '';

      case 'date':
        return new Date().toString();

      case 'whoami':
        return 'user@ai-environment';

      case 'ls':
        return `documents/  projects/  notes.txt  readme.md  config.json`;

      case 'cat':
        if (parts[1] === 'readme.md') {
          return '# AI Environment\n\nThis is a virtual desktop environment built with React.\nDouble-click icons on the desktop to open apps.';
        }
        if (parts[1] === 'notes.txt') {
          return 'Remember to explore all the apps!\n- Terminal\n- Notepad\n- Calculator\n- Browser\n- Gallery';
        }
        return `cat: ${parts[1] || ''}: No such file or directory`;

      case 'clear':
        setHistory([]);
        return null;

      case 'neofetch':
        return `
   ╔═══════════╗    user@ai-environment
   ║  AI  ENV  ║    ──────────────────
   ║   v1.0    ║    OS: AI Environment v1.0
   ║           ║    Host: Web Browser
   ╚═══════════╝    Kernel: React 18
                     Shell: ai-terminal
                     Resolution: ${window.innerWidth}x${window.innerHeight}
                     Theme: Dark Glass
                     CPU: Virtual Core`;

      case 'calc':
        try {
          const expr = parts.slice(1).join('');
          const result = Function('"use strict"; return (' + expr.replace(/[^0-9+\-*/().]/g, '') + ')')();
          return `= ${result}`;
        } catch {
          return 'Error: Invalid expression';
        }

      case '':
        return null;

      default:
        return `Command not found: ${command}. Type "help" for available commands.`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newHistory: HistoryEntry[] = [
      ...history,
      { type: 'input', content: input },
    ];

    const output = processCommand(input);
    if (output !== null) {
      newHistory.push({ type: 'output', content: output });
    }

    setHistory(newHistory);
    setInput('');
  };

  return (
    <div
      className="h-full bg-gray-950 p-3 font-mono text-sm overflow-y-auto cursor-text"
      onClick={() => inputRef.current?.focus()}
    >
      {history.map((entry, i) => (
        <div key={i} className="mb-1">
          {entry.type === 'input' ? (
            <div className="text-green-400">
              <span className="text-blue-400">user@ai-env</span>
              <span className="text-white/50">:</span>
              <span className="text-purple-400">~</span>
              <span className="text-white/50">$ </span>
              {entry.content}
            </div>
          ) : (
            <pre className="text-white/70 whitespace-pre-wrap">{entry.content}</pre>
          )}
        </div>
      ))}

      <form onSubmit={handleSubmit} className="flex items-center">
        <span className="text-blue-400">user@ai-env</span>
        <span className="text-white/50">:</span>
        <span className="text-purple-400">~</span>
        <span className="text-white/50">$ </span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 bg-transparent text-white outline-none ml-1 caret-white"
          autoFocus
          spellCheck={false}
        />
      </form>
      <div ref={bottomRef} />
    </div>
  );
}
