import { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCw, Globe, Search } from 'lucide-react';

interface Page {
  title: string;
  url: string;
  content: React.ReactNode;
}

const pages: Record<string, Page> = {
  'home': {
    title: 'New Tab',
    url: 'ai://home',
    content: (
      <div className="flex flex-col items-center justify-center h-full px-8">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-6">
          <Globe size={32} className="text-white" />
        </div>
        <h1 className="text-white text-2xl font-bold mb-2">AI Browser</h1>
        <p className="text-white/40 text-sm mb-6">A built-in web browser</p>
        <div className="grid grid-cols-3 gap-3 w-full max-w-sm">
          {[
            { name: 'About', url: 'about' },
            { name: 'News', url: 'news' },
            { name: 'Weather', url: 'weather' },
          ].map(item => (
            <div key={item.url} className="p-3 rounded-lg bg-white/5 text-center">
              <span className="text-white/70 text-xs">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  'about': {
    title: 'About - AI Environment',
    url: 'ai://about',
    content: (
      <div className="p-8 max-w-lg mx-auto">
        <h1 className="text-white text-2xl font-bold mb-4">About AI Environment</h1>
        <p className="text-white/60 text-sm leading-relaxed mb-4">
          AI Environment is a virtual desktop operating system built entirely with web technologies. 
          It demonstrates what's possible with React, TypeScript, and modern CSS.
        </p>
        <p className="text-white/60 text-sm leading-relaxed">
          Every component is hand-crafted — from the window management system to the individual applications.
          No external UI framework was used for the desktop environment itself.
        </p>
      </div>
    ),
  },
  'news': {
    title: 'Tech News',
    url: 'ai://news',
    content: (
      <div className="p-8 max-w-lg mx-auto">
        <h1 className="text-white text-2xl font-bold mb-6">📰 Tech News</h1>
        <div className="space-y-4">
          {[
            { title: 'AI Creates Its Own Desktop Environment', time: '2 min ago', tag: 'AI' },
            { title: 'React 19 Released with New Features', time: '1 hour ago', tag: 'Web' },
            { title: 'TypeScript 6.0 Announced', time: '3 hours ago', tag: 'Dev' },
            { title: 'WebAssembly Gets Major Performance Boost', time: '5 hours ago', tag: 'Tech' },
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded text-[10px] bg-blue-500/20 text-blue-400">{item.tag}</span>
                <span className="text-white/30 text-xs">{item.time}</span>
              </div>
              <h3 className="text-white/80 text-sm font-medium">{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  'weather': {
    title: 'Weather',
    url: 'ai://weather',
    content: (
      <div className="p-8 max-w-lg mx-auto">
        <h1 className="text-white text-2xl font-bold mb-6">🌤️ Weather</h1>
        <div className="p-6 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10">
          <div className="text-center">
            <div className="text-5xl mb-2">☀️</div>
            <div className="text-white text-4xl font-light mb-1">72°F</div>
            <div className="text-white/60 text-sm">Sunny • Virtual City</div>
          </div>
          <div className="grid grid-cols-4 gap-2 mt-6">
            {['Mon', 'Tue', 'Wed', 'Thu'].map((day, i) => (
              <div key={day} className="text-center p-2 rounded-lg bg-white/5">
                <div className="text-white/40 text-xs mb-1">{day}</div>
                <div className="text-lg">{['☀️', '⛅', '🌧️', '☀️'][i]}</div>
                <div className="text-white/60 text-xs mt-1">{[72, 68, 61, 75][i]}°</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
};

export default function BrowserApp() {
  const [currentPage, setCurrentPage] = useState('home');
  const [urlInput, setUrlInput] = useState('');
  const [history, setHistory] = useState<string[]>(['home']);
  const [historyIndex, setHistoryIndex] = useState(0);

  const navigate = (page: string) => {
    if (pages[page]) {
      setCurrentPage(page);
      const newHistory = [...history.slice(0, historyIndex + 1), page];
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
    }
  };

  const goBack = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setCurrentPage(history[historyIndex - 1]);
    }
  };

  const goForward = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setCurrentPage(history[historyIndex + 1]);
    }
  };

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const page = urlInput.replace('ai://', '').trim();
    if (pages[page]) {
      navigate(page);
    }
    setUrlInput('');
  };

  const page = pages[currentPage];

  return (
    <div className="h-full flex flex-col bg-gray-900">
      {/* Browser Toolbar */}
      <div className="flex items-center gap-2 px-3 py-2 bg-gray-800/50 border-b border-white/5">
        <button
          onClick={goBack}
          disabled={historyIndex === 0}
          className="p-1 rounded hover:bg-white/10 text-white/50 disabled:opacity-30 transition-colors"
        >
          <ArrowLeft size={16} />
        </button>
        <button
          onClick={goForward}
          disabled={historyIndex >= history.length - 1}
          className="p-1 rounded hover:bg-white/10 text-white/50 disabled:opacity-30 transition-colors"
        >
          <ArrowRight size={16} />
        </button>
        <button
          onClick={() => navigate('home')}
          className="p-1 rounded hover:bg-white/10 text-white/50 transition-colors"
        >
          <RotateCw size={14} />
        </button>

        <form onSubmit={handleUrlSubmit} className="flex-1 flex">
          <div className="flex-1 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
            <Search size={12} className="text-white/30" />
            <input
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder={page.url}
              className="flex-1 bg-transparent text-white/70 text-xs outline-none placeholder:text-white/30"
            />
          </div>
        </form>
      </div>

      {/* Page Content */}
      <div className="flex-1 overflow-y-auto">
        {page.content}
      </div>
    </div>
  );
}
