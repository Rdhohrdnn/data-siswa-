import React from 'react';
import { BookOpen, Sparkles, Heart, ShieldCheck, Zap } from 'lucide-react';
import { HeaderBar } from './HeaderBar';

interface TentangScreenProps {
  onBack: () => void;
}

export const TentangScreen: React.FC<TentangScreenProps> = ({ onBack }) => {
  return (
    <div className="flex flex-col min-h-full bg-slate-50">
      <HeaderBar title="Tentang Aplikasi" onBack={onBack} variant="purple" />

      <div className="p-6 flex-1 max-w-md mx-auto w-full flex flex-col items-center text-center justify-between">
        <div className="w-full space-y-6 pt-2">
          {/* Logo Illustration (Graduation cap on stacked books) */}
          <div className="flex justify-center">
            <div className="relative w-28 h-28 bg-indigo-100 rounded-3xl p-4 flex flex-col items-center justify-center border-2 border-indigo-200 shadow-lg shadow-indigo-100">
              <div className="w-16 h-12 bg-gradient-to-r from-emerald-500 via-purple-500 to-indigo-600 rounded-lg shadow-sm flex items-center justify-center mb-1">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <div className="absolute -top-3 -right-2 bg-indigo-600 text-white rounded-xl p-2 shadow-md">
                <Sparkles className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* App Title & Version */}
          <div>
            <h1 className="text-xl font-bold text-slate-800">Manajemen Data Siswa</h1>
            <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full inline-block mt-1 border border-indigo-100">
              Versi 1.0.0
            </span>
            <p className="text-xs text-slate-500 mt-3 max-w-xs mx-auto leading-relaxed">
              Aplikasi sederhana untuk mengelola data siswa dengan mudah dan cepat.
            </p>
          </div>

          {/* Features Highlight */}
          <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-xs text-left space-y-3">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Fitur Utama:
            </h3>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600 shrink-0">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-800">Pengelolaan Cepat & Responsif</h4>
                <p className="text-[11px] text-slate-500">Tambah, lihat, edit, dan hapus data siswa secara instan.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-800">Penyimpanan Lokal Mandiri</h4>
                <p className="text-[11px] text-slate-500">Data tersimpan otomatis di browser secara aman.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="py-6 text-xs text-slate-400 flex items-center gap-1 justify-center">
          Dibuat dengan <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> menggunakan Web Tech & React
        </div>
      </div>
    </div>
  );
};
