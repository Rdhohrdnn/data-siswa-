import React from 'react';
import { Home, Info } from 'lucide-react';
import { ViewState } from '../types';

interface BottomNavProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, onNavigate }) => {
  const isHomeActive = currentView === 'home' || currentView === 'tambah' || currentView === 'lihat' || currentView === 'hapus';
  const isTentangActive = currentView === 'tentang';

  return (
    <nav className="bg-white border-t border-gray-100 py-2 px-6 flex justify-around items-center sticky bottom-0 z-20 shadow-xs">
      {/* Home Tab */}
      <button
        onClick={() => onNavigate('home')}
        className={`flex flex-col items-center gap-1 transition-colors ${
          isHomeActive ? 'text-indigo-600 font-semibold' : 'text-gray-400 hover:text-gray-600'
        }`}
        id="nav-home-btn"
      >
        <Home className={`w-5 h-5 ${isHomeActive ? 'fill-indigo-600/15' : ''}`} />
        <span className="text-xs">Home</span>
      </button>

      {/* Tentang Tab */}
      <button
        onClick={() => onNavigate('tentang')}
        className={`flex flex-col items-center gap-1 transition-colors ${
          isTentangActive ? 'text-indigo-600 font-semibold' : 'text-gray-400 hover:text-gray-600'
        }`}
        id="nav-tentang-btn"
      >
        <Info className={`w-5 h-5 ${isTentangActive ? 'fill-indigo-600/15' : ''}`} />
        <span className="text-xs">Tentang</span>
      </button>
    </nav>
  );
};
