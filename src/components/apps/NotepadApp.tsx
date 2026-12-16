import { useState } from 'react';
import { Save } from 'lucide-react';

export default function NotepadApp() {
  const [content, setContent] = useState(`Welcome to Notepad!

This is a simple text editor in the AI Environment.
You can write notes, code, or anything you like.

Features:
- Simple text editing
- Word and character count
- Clean interface

Start typing below...
`);
  const [saved, setSaved] = useState(false);

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const charCount = content.length;
  const lineCount = content.split('\n').length;

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="h-full flex flex-col bg-gray-900">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-3 py-2 bg-gray-800/50 border-b border-white/5">
        <div className="flex items-center gap-3">
          <button
            onClick={handleSave}
            className="flex items-center gap-1 px-2 py-1 rounded text-xs text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          >
            <Save size={12} />
            Save
          </button>
          {saved && <span className="text-green-400 text-xs">✓ Saved!</span>}
        </div>
        <div className="text-white/40 text-xs">
          Ln {lineCount} | {wordCount} words | {charCount} chars
        </div>
      </div>

      {/* Editor */}
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="flex-1 bg-transparent text-white/90 p-4 outline-none resize-none font-mono text-sm leading-relaxed"
        spellCheck={false}
        placeholder="Start typing..."
      />
    </div>
  );
}
