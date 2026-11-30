import React, { useEffect, useState } from 'react';
import { Heart, MinusCircle, Ban } from 'lucide-react';
import { audioSynthesizer } from '../utils/audioSynthesizer';

interface TasteDiveReactionButtonsProps {
  itemId: string;
  initialLikes?: number;
  initialMeh?: number;
  initialDislike?: number;
  showCounts?: boolean;
  className?: string;
}

export type ReactionType = 'like' | 'meh' | 'dislike' | null;

function readStoredReaction(itemId: string): ReactionType {
  try {
    const stored = localStorage.getItem(`cinemind_reaction_${itemId}`);
    return (stored as ReactionType) || null;
  } catch {
    return null;
  }
}

export default function TasteDiveReactionButtons({
  itemId,
  initialLikes = 142,
  initialMeh = 12,
  initialDislike = 8,
  showCounts = false,
  className = ''
}: TasteDiveReactionButtonsProps) {
  const [reaction, setReaction] = useState<ReactionType>(() => readStoredReaction(itemId));
  const [likes, setLikes] = useState(() => initialLikes + (readStoredReaction(itemId) === 'like' ? 1 : 0));
  const [meh, setMeh] = useState(() => initialMeh + (readStoredReaction(itemId) === 'meh' ? 1 : 0));
  const [dislike, setDislike] = useState(() => initialDislike + (readStoredReaction(itemId) === 'dislike' ? 1 : 0));

  useEffect(() => {
    const syncFromStorage = () => {
      const stored = readStoredReaction(itemId);
      setReaction(stored);
      setLikes(initialLikes + (stored === 'like' ? 1 : 0));
      setMeh(initialMeh + (stored === 'meh' ? 1 : 0));
      setDislike(initialDislike + (stored === 'dislike' ? 1 : 0));
    };

    syncFromStorage();

    const onExternalUpdate = (e: Event) => {
      const detail = (e as CustomEvent<{ itemId?: string }>).detail;
      if (!detail || detail.itemId === itemId) {
        syncFromStorage();
      }
    };
    window.addEventListener('cinemind-reaction-updated', onExternalUpdate);
    return () => window.removeEventListener('cinemind-reaction-updated', onExternalUpdate);
  }, [itemId, initialLikes, initialMeh, initialDislike]);

  const handleToggle = (type: 'like' | 'meh' | 'dislike', e: React.MouseEvent) => {
    e.stopPropagation();
    audioSynthesizer.playHoverSound();

    if (reaction === type) {
      // Untoggle
      setReaction(null);
      try {
        localStorage.removeItem(`cinemind_reaction_${itemId}`);
      } catch {}
      if (type === 'like') setLikes(prev => Math.max(0, prev - 1));
      if (type === 'meh') setMeh(prev => Math.max(0, prev - 1));
      if (type === 'dislike') setDislike(prev => Math.max(0, prev - 1));
    } else {
      // Toggle new reaction
      if (reaction === 'like') setLikes(prev => Math.max(0, prev - 1));
      if (reaction === 'meh') setMeh(prev => Math.max(0, prev - 1));
      if (reaction === 'dislike') setDislike(prev => Math.max(0, prev - 1));

      setReaction(type);
      try {
        localStorage.setItem(`cinemind_reaction_${itemId}`, type);
      } catch {}

      if (type === 'like') {
        audioSynthesizer.playBookmarkSound();
        setLikes(prev => prev + 1);
      } else if (type === 'meh') {
        setMeh(prev => prev + 1);
      } else if (type === 'dislike') {
        setDislike(prev => prev + 1);
      }
    }
    window.dispatchEvent(new CustomEvent('cinemind-reaction-updated', { detail: { itemId } }));
  };

  const formatCount = (num: number) => {
    if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
    return num.toString();
  };

  if (showCounts) {
    // Large reaction card style used on the diagonal banner (Screenshot 4)
    return (
      <div className={`inline-flex items-center bg-white text-slate-800 rounded-xl shadow-md border border-slate-200/80 p-2 gap-3 sm:gap-4 select-none ${className}`}>
        {/* Like */}
        <button
          type="button"
          onClick={(e) => handleToggle('like', e)}
          className={`flex flex-col items-center min-w-[48px] p-1.5 rounded-lg transition-colors cursor-pointer group ${
            reaction === 'like' ? 'text-rose-600 bg-rose-50' : 'text-slate-700 hover:text-rose-500 hover:bg-slate-50'
          }`}
          title="I like this film"
        >
          <div className="flex items-center gap-1">
            <Heart className={`w-4 h-4 transition-transform group-hover:scale-110 ${reaction === 'like' ? 'fill-rose-500 text-rose-500' : 'stroke-[2.2]'}`} />
            <span className="font-extrabold text-xs font-mono">{formatCount(likes)}</span>
          </div>
          <span className="text-[10px] font-semibold text-slate-500 group-hover:text-rose-600 mt-0.5">Like</span>
        </button>

        <div className="w-px h-6 bg-slate-200" />

        {/* Meh */}
        <button
          type="button"
          onClick={(e) => handleToggle('meh', e)}
          className={`flex flex-col items-center min-w-[44px] p-1.5 rounded-lg transition-colors cursor-pointer group ${
            reaction === 'meh' ? 'text-amber-600 bg-amber-50' : 'text-slate-700 hover:text-amber-600 hover:bg-slate-50'
          }`}
          title="It's just okay / meh"
        >
          <div className="flex items-center gap-1">
            <MinusCircle className={`w-4 h-4 transition-transform group-hover:scale-110 ${reaction === 'meh' ? 'fill-amber-400 text-amber-700' : 'stroke-[2.2]'}`} />
            <span className="font-extrabold text-xs font-mono">{formatCount(meh)}</span>
          </div>
          <span className="text-[10px] font-semibold text-slate-500 group-hover:text-amber-600 mt-0.5">Meh</span>
        </button>

        <div className="w-px h-6 bg-slate-200" />

        {/* Dislike */}
        <button
          type="button"
          onClick={(e) => handleToggle('dislike', e)}
          className={`flex flex-col items-center min-w-[44px] p-1.5 rounded-lg transition-colors cursor-pointer group ${
            reaction === 'dislike' ? 'text-red-700 bg-red-50' : 'text-slate-700 hover:text-red-600 hover:bg-slate-50'
          }`}
          title="Not for me / Dislike"
        >
          <div className="flex items-center gap-1">
            <Ban className={`w-4 h-4 transition-transform group-hover:scale-110 ${reaction === 'dislike' ? 'text-red-600 stroke-[2.5]' : 'stroke-[2.2]'}`} />
            <span className="font-extrabold text-xs font-mono">{formatCount(dislike)}</span>
          </div>
          <span className="text-[10px] font-semibold text-slate-500 group-hover:text-red-600 mt-0.5">Dislike</span>
        </button>
      </div>
    );
  }

  // Compact card-bottom row format with tactile micro-interactions
  return (
    <div className={`flex items-center justify-between w-full px-2 py-1 bg-slate-50/90 dark:bg-slate-900/70 hover:bg-slate-100/90 dark:hover:bg-slate-800/80 transition-colors rounded-xl border border-slate-200/80 dark:border-white/10 shadow-2xs ${className}`}>
      {/* Like */}
      <button
        type="button"
        onClick={(e) => handleToggle('like', e)}
        className={`p-1.5 rounded-lg transition-all cursor-pointer hover:scale-115 active:scale-90 ${
          reaction === 'like'
            ? 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 shadow-2xs'
            : 'text-slate-400 hover:text-rose-500 hover:bg-rose-50/60 dark:hover:bg-rose-950/30'
        }`}
        title="Like"
      >
        <Heart className={`w-3.5 h-3.5 ${reaction === 'like' ? 'fill-rose-500 text-rose-500' : 'stroke-[2.2]'}`} />
      </button>

      {/* Meh */}
      <button
        type="button"
        onClick={(e) => handleToggle('meh', e)}
        className={`p-1.5 rounded-lg transition-all cursor-pointer hover:scale-115 active:scale-90 ${
          reaction === 'meh'
            ? 'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 shadow-2xs'
            : 'text-slate-400 hover:text-amber-600 hover:bg-amber-50/60 dark:hover:bg-amber-950/30'
        }`}
        title="Meh"
      >
        <MinusCircle className={`w-3.5 h-3.5 ${reaction === 'meh' ? 'fill-amber-400 text-amber-700' : 'stroke-[2.2]'}`} />
      </button>

      {/* Dislike */}
      <button
        type="button"
        onClick={(e) => handleToggle('dislike', e)}
        className={`p-1.5 rounded-lg transition-all cursor-pointer hover:scale-115 active:scale-90 ${
          reaction === 'dislike'
            ? 'text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/60 shadow-2xs'
            : 'text-slate-400 hover:text-red-600 hover:bg-red-50/60 dark:hover:bg-red-950/30'
        }`}
        title="Dislike"
      >
        <Ban className={`w-3.5 h-3.5 ${reaction === 'dislike' ? 'stroke-[2.5] text-red-600' : 'stroke-[2.2]'}`} />
      </button>
    </div>
  );
}
