import React from 'react';
import { UserPlus, ListChecks, Trash2, LogOut, ChevronRight, Users, GraduationCap, CheckCircle2 } from 'lucide-react';
import { ViewState, Student } from '../types';

interface HomeScreenProps {
  students: Student[];
  onNavigate: (view: ViewState) => void;
  onLogout: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ students, onNavigate, onLogout }) => {
  const totalStudents = students.length;
  const activeStudents = students.filter((s) => s.status === 'Aktif').length;
  const totalClasses = new Set(students.map((s) => s.kelas)).size;

  return (
    <div className="flex flex-col min-h-full bg-slate-50 pb-6">
      {/* Top Banner with Gradient */}
      <div className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 text-white px-6 pt-8 pb-12 rounded-b-[2rem] shadow-lg relative overflow-hidden">
        {/* Decorative Circles */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-24 h-24 bg-purple-500/20 rounded-full blur-lg pointer-events-none" />

        <div className="flex items-center justify-between relative z-10">
          <div>
            <span className="text-xs font-medium tracking-wide bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-indigo-100 inline-block mb-2">
              Selamat Datang 👋
            </span>
            <h1 className="text-2xl font-bold text-white tracking-tight leading-tight">
              Manajemen<br />Data Siswa
            </h1>
            <p className="text-xs text-indigo-100/90 mt-1">
              Kelola data siswa dengan mudah
            </p>
          </div>

          {/* Graphic Avatar / Illustration */}
          <div className="relative w-24 h-24 flex items-center justify-center">
            <div className="w-20 h-20 bg-indigo-500/40 rounded-full flex items-center justify-center backdrop-blur-xs border border-white/20 shadow-inner">
              <GraduationCap className="w-12 h-12 text-white drop-shadow-md" />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-emerald-400 text-slate-900 rounded-full p-1 shadow-md">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Menu Cards Container */}
      <div className="px-5 -mt-6 relative z-10 flex flex-col gap-3">
        <div className="bg-white rounded-2xl p-2 shadow-md border border-slate-100 space-y-1">
          {/* 1. Tambah Data Siswa */}
          <button
            onClick={() => onNavigate('tambah')}
            className="w-full flex items-center justify-between p-3.5 hover:bg-indigo-50/50 rounded-xl transition-all group text-left"
            id="menu-tambah-btn"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <UserPlus className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">
                  Tambah Data Siswa
                </h3>
                <p className="text-xs text-slate-400">Tambah data siswa baru</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-500 group-hover:translate-x-0.5 transition-all" />
          </button>

          {/* 2. Lihat Data Siswa */}
          <button
            onClick={() => onNavigate('lihat')}
            className="w-full flex items-center justify-between p-3.5 hover:bg-emerald-50/50 rounded-xl transition-all group text-left"
            id="menu-lihat-btn"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <ListChecks className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-800 group-hover:text-emerald-600 transition-colors">
                  Lihat Data Siswa
                </h3>
                <p className="text-xs text-slate-400">Lihat semua data siswa</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-emerald-500 group-hover:translate-x-0.5 transition-all" />
          </button>

          {/* 3. Hapus Data Siswa */}
          <button
            onClick={() => onNavigate('hapus')}
            className="w-full flex items-center justify-between p-3.5 hover:bg-amber-50/50 rounded-xl transition-all group text-left"
            id="menu-hapus-btn"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-800 group-hover:text-amber-600 transition-colors">
                  Hapus Data Siswa
                </h3>
                <p className="text-xs text-slate-400">Hapus data siswa</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-amber-500 group-hover:translate-x-0.5 transition-all" />
          </button>

          {/* 4. Keluar */}
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-between p-3.5 hover:bg-rose-50/50 rounded-xl transition-all group text-left"
            id="menu-keluar-btn"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-600 group-hover:bg-rose-100 group-hover:text-rose-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-all">
                <LogOut className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-800 group-hover:text-rose-600 transition-colors">
                  Keluar
                </h3>
                <p className="text-xs text-slate-400">Keluar dari aplikasi</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-rose-500 group-hover:translate-x-0.5 transition-all" />
          </button>
        </div>

        {/* Quick Statistics Bar */}
        <div className="bg-white rounded-2xl p-4 shadow-xs border border-slate-100 mt-1">
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-indigo-500" />
            Ringkasan Statistik
          </h4>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2.5 rounded-xl bg-indigo-50/60 border border-indigo-100/50">
              <span className="block text-xl font-bold text-indigo-700">{totalStudents}</span>
              <span className="text-[11px] text-indigo-600/80 font-medium">Total Siswa</span>
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-50/60 border border-emerald-100/50">
              <span className="block text-xl font-bold text-emerald-700">{activeStudents}</span>
              <span className="text-[11px] text-emerald-600/80 font-medium">Siswa Aktif</span>
            </div>
            <div className="p-2.5 rounded-xl bg-purple-50/60 border border-purple-100/50">
              <span className="block text-xl font-bold text-purple-700">{totalClasses}</span>
              <span className="text-[11px] text-purple-600/80 font-medium">Total Kelas</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
