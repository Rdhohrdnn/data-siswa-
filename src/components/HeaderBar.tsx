import React from 'react';
import { ChevronLeft } from 'lucide-react';

interface HeaderBarProps {
  title: string;
  onBack: () => void;
  rightAction?: React.ReactNode;
  variant?: 'purple' | 'red' | 'default';
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  title,
  onBack,
  rightAction,
  variant = 'purple',
}) => {
  const bgClass =
    variant === 'red'
      ? 'bg-rose-500 text-white'
      : variant === 'purple'
      ? 'bg-indigo-600 text-white'
      : 'bg-white text-slate-800 border-b border-slate-100';

  return (
    <div className={`px-4 py-3.5 flex items-center justify-between sticky top-0 z-20 shadow-xs ${bgClass}`}>
      <button
        onClick={onBack}
        className="p-1.5 -ml-1 rounded-full hover:bg-white/20 active:bg-white/30 transition-colors flex items-center justify-center"
        id="header-back-btn"
        aria-label="Kembali"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <h2 className="text-base font-semibold tracking-wide text-center flex-1 mx-2 truncate">
        {title}
      </h2>

      <div className="w-8 flex items-center justify-end">{rightAction}</div>
    </div>
  );
};
