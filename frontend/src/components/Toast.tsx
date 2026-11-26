import React from 'react';
import { Bookmark, RotateCcw, X } from 'lucide-react';
import { Movie } from '../types';

export interface ToastState {
  visible: boolean;
  message: string;
  movie: Movie | null;
}

interface ToastProps {
  toast: ToastState;
  onClose: () => void;
  onUndo: (movie: Movie) => void;
}

export default function Toast({ 
  toast, 
  onClose, 
  onUndo 
}: ToastProps) {
  if (!toast || !toast.visible) return null;

  return (
    <div 
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-4 py-3 bg-slate-900/95 text-white rounded-2xl shadow-2xl border border-slate-700 backdrop-blur-md animate-in fade-in slide-in-from-bottom-3 duration-200 max-w-[90vw] sm:max-w-md"
      role="status"
      aria-live="polite"
    >
      <div className="w-8 h-8 rounded-xl bg-orange-500/20 border border-orange-400/40 flex items-center justify-center shrink-0">
        <Bookmark className="w-4 h-4 text-[#E75A3C] fill-[#E75A3C]" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs sm:text-sm font-semibold truncate font-sans">
          {toast.message}
        </p>
      </div>

      {toast.movie && (
        <button
          type="button"
          onClick={() => {
            if (toast.movie) onUndo(toast.movie);
            onClose();
          }}
          className="px-2.5 py-1 text-xs font-mono font-bold uppercase tracking-wider text-orange-300 hover:text-white bg-orange-500/20 hover:bg-orange-500/40 rounded-lg transition-colors flex items-center gap-1 cursor-pointer shrink-0 border border-orange-500/40"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Undo</span>
        </button>
      )}

      <button
        type="button"
        onClick={onClose}
        className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 cursor-pointer shrink-0"
        aria-label="Dismiss notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
