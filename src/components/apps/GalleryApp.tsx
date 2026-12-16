import { useState } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';

interface GalleryImage {
  id: number;
  gradient: string;
  title: string;
  emoji: string;
}

const images: GalleryImage[] = [
  { id: 1, gradient: 'from-blue-500 to-purple-600', title: 'Nebula Dreams', emoji: '🌌' },
  { id: 2, gradient: 'from-green-400 to-cyan-500', title: 'Ocean Breeze', emoji: '🌊' },
  { id: 3, gradient: 'from-orange-400 to-pink-500', title: 'Sunset Glow', emoji: '🌅' },
  { id: 4, gradient: 'from-yellow-400 to-orange-500', title: 'Golden Hour', emoji: '☀️' },
  { id: 5, gradient: 'from-purple-500 to-pink-500', title: 'Aurora', emoji: '✨' },
  { id: 6, gradient: 'from-teal-400 to-blue-500', title: 'Deep Sea', emoji: '🐠' },
  { id: 7, gradient: 'from-red-500 to-orange-500', title: 'Volcanic', emoji: '🌋' },
  { id: 8, gradient: 'from-indigo-500 to-purple-500', title: 'Midnight', emoji: '🌙' },
  { id: 9, gradient: 'from-emerald-400 to-teal-500', title: 'Forest', emoji: '🌲' },
];

export default function GalleryApp() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);

  const selectedImage = selectedIndex !== null ? images[selectedIndex] : null;

  const goNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % images.length);
      setZoom(1);
    }
  };

  const goPrev = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + images.length) % images.length);
      setZoom(1);
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-900">
      {selectedIndex === null ? (
        <>
          {/* Gallery Header */}
          <div className="px-4 py-3 border-b border-white/5">
            <h2 className="text-white/80 text-sm font-medium">Gallery — {images.length} images</h2>
          </div>

          {/* Grid */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="grid grid-cols-3 gap-3">
              {images.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => { setSelectedIndex(i); setZoom(1); }}
                  className={`aspect-square rounded-lg bg-gradient-to-br ${img.gradient} flex items-center justify-center hover:scale-105 transition-transform cursor-pointer relative overflow-hidden group`}
                >
                  <span className="text-4xl group-hover:scale-110 transition-transform">{img.emoji}</span>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                  <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-white text-xs">{img.title}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Viewer Toolbar */}
          <div className="flex items-center justify-between px-4 py-2 border-b border-white/5">
            <span className="text-white/60 text-sm">{selectedImage?.title}</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setZoom(Math.max(0.5, zoom - 0.25))}
                className="p-1 rounded hover:bg-white/10 text-white/50 transition-colors"
              >
                <ZoomOut size={16} />
              </button>
              <span className="text-white/40 text-xs">{Math.round(zoom * 100)}%</span>
              <button
                onClick={() => setZoom(Math.min(2, zoom + 0.25))}
                className="p-1 rounded hover:bg-white/10 text-white/50 transition-colors"
              >
                <ZoomIn size={16} />
              </button>
              <button
                onClick={() => { setSelectedIndex(null); setZoom(1); }}
                className="ml-2 px-2 py-1 rounded text-xs text-white/50 hover:text-white hover:bg-white/10 transition-colors"
              >
                Back to Gallery
              </button>
            </div>
          </div>

          {/* Image Viewer */}
          <div className="flex-1 flex items-center justify-center relative overflow-hidden">
            <button
              onClick={goPrev}
              className="absolute left-4 z-10 p-2 rounded-full bg-black/30 hover:bg-black/50 text-white transition-colors"
            >
              <ChevronLeft size={24} />
            </button>

            <div
              className={`w-64 h-64 rounded-xl bg-gradient-to-br ${selectedImage?.gradient} flex items-center justify-center transition-transform duration-200`}
              style={{ transform: `scale(${zoom})` }}
            >
              <span className="text-7xl">{selectedImage?.emoji}</span>
            </div>

            <button
              onClick={goNext}
              className="absolute right-4 z-10 p-2 rounded-full bg-black/30 hover:bg-black/50 text-white transition-colors"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Thumbnail Strip */}
          <div className="px-4 py-3 border-t border-white/5 flex gap-2 overflow-x-auto justify-center">
            {images.map((img, i) => (
              <button
                key={img.id}
                onClick={() => { setSelectedIndex(i); setZoom(1); }}
                className={`w-10 h-10 rounded-md bg-gradient-to-br ${img.gradient} flex items-center justify-center shrink-0 transition-all ${
                  i === selectedIndex ? 'ring-2 ring-white scale-110' : 'opacity-50 hover:opacity-80'
                }`}
              >
                <span className="text-sm">{img.emoji}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
