import React, { useState, useEffect } from 'react';
import { Smartphone, Monitor, RotateCcw, Wifi, Battery, Signal } from 'lucide-react';
import { Student, ViewState } from './types';
import { INITIAL_STUDENTS } from './data/sampleStudents';
import { HomeScreen } from './components/HomeScreen';
import { TambahScreen } from './components/TambahScreen';
import { LihatScreen } from './components/LihatScreen';
import { HapusScreen } from './components/HapusScreen';
import { TentangScreen } from './components/TentangScreen';
import { BottomNav } from './components/BottomNav';
import { AlertModal } from './components/SuccessModal';
import { EditStudentModal } from './components/EditStudentModal';

const STORAGE_KEY = 'manajemen_siswa_data_v2';

export default function App() {
  const [students, setStudents] = useState<Student[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: Student[] = JSON.parse(saved);
        return parsed.map((s) =>
          s.nama === 'Budi Santoso' ? { ...s, nama: 'Gadi Santoso' } : s
        );
      }
    } catch (e) {
      console.error('Failed to parse saved student data', e);
    }
    return INITIAL_STUDENTS;
  });

  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [isMobileFrameMode, setIsMobileFrameMode] = useState<boolean>(true);

  // Modal states
  const [alertState, setAlertState] = useState<{
    isOpen: boolean;
    type: 'success' | 'danger' | 'info';
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    onConfirm?: () => void;
  }>({
    isOpen: false,
    type: 'success',
    title: '',
    message: '',
  });

  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  // Sync with localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    } catch (e) {
      console.error('Failed to save student data', e);
    }
  }, [students]);

  // Handlers
  const handleAddStudent = (newStudentData: Omit<Student, 'id' | 'createdAt'>) => {
    const newStudent: Student = {
      ...newStudentData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };

    setStudents((prev) => [newStudent, ...prev]);

    // Show Success Modal as shown in mockup frame 6
    setAlertState({
      isOpen: true,
      type: 'success',
      title: 'Berhasil!',
      message: 'Data siswa berhasil disimpan.',
      confirmText: 'OK',
      onConfirm: () => {
        setAlertState((prev) => ({ ...prev, isOpen: false }));
        setCurrentView('lihat');
      },
    });
  };

  const handleUpdateStudent = (updatedStudent: Student) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === updatedStudent.id ? updatedStudent : s))
    );

    setAlertState({
      isOpen: true,
      type: 'success',
      title: 'Berhasil!',
      message: 'Data siswa berhasil diperbarui.',
      confirmText: 'OK',
      onConfirm: () => {
        setAlertState((prev) => ({ ...prev, isOpen: false }));
      },
    });
  };

  const handleDeleteRequest = (studentId: string) => {
    const targetStudent = students.find((s) => s.id === studentId);
    if (!targetStudent) return;

    setAlertState({
      isOpen: true,
      type: 'danger',
      title: 'Konfirmasi Hapus',
      message: `Apakah Anda yakin ingin menghapus data siswa "${targetStudent.nama}"?`,
      confirmText: 'Hapus Data',
      cancelText: 'Batal',
      onConfirm: () => {
        setStudents((prev) => prev.filter((s) => s.id !== studentId));
        setAlertState({
          isOpen: true,
          type: 'success',
          title: 'Berhasil!',
          message: 'Data siswa berhasil dihapus.',
          confirmText: 'OK',
          onConfirm: () => {
            setAlertState((prev) => ({ ...prev, isOpen: false }));
          },
        });
      },
    });
  };

  const handleLogout = () => {
    setAlertState({
      isOpen: true,
      type: 'info',
      title: 'Keluar Aplikasi',
      message: 'Apakah Anda yakin ingin keluar dari aplikasi Manajemen Data Siswa?',
      confirmText: 'Ya, Keluar',
      cancelText: 'Batal',
      onConfirm: () => {
        setAlertState({
          isOpen: true,
          type: 'success',
          title: 'Terima Kasih!',
          message: 'Anda telah berhasil keluar.',
          confirmText: 'Kembali ke Utam',
          onConfirm: () => {
            setAlertState((prev) => ({ ...prev, isOpen: false }));
            setCurrentView('home');
          },
        });
      },
    });
  };

  const handleResetSampleData = () => {
    setStudents(INITIAL_STUDENTS);
    setAlertState({
      isOpen: true,
      type: 'info',
      title: 'Data Direset',
      message: 'Data sampel awal telah berhasil dimuat kembali.',
      confirmText: 'OK',
      onConfirm: () => {
        setAlertState((prev) => ({ ...prev, isOpen: false }));
      },
    });
  };

  // Render main screen view
  const renderScreenContent = () => {
    switch (currentView) {
      case 'home':
        return (
          <HomeScreen
            students={students}
            onNavigate={(view) => setCurrentView(view)}
            onLogout={handleLogout}
          />
        );
      case 'tambah':
        return (
          <TambahScreen
            onBack={() => setCurrentView('home')}
            onSave={handleAddStudent}
          />
        );
      case 'lihat':
        return (
          <LihatScreen
            students={students}
            onBack={() => setCurrentView('home')}
            onNavigateAdd={() => setCurrentView('tambah')}
            onEditStudent={(student) => setEditingStudent(student)}
            onDeleteStudent={handleDeleteRequest}
            onResetSampleData={handleResetSampleData}
          />
        );
      case 'hapus':
        return (
          <HapusScreen
            students={students}
            onBack={() => setCurrentView('home')}
            onDelete={handleDeleteRequest}
          />
        );
      case 'tentang':
        return <TentangScreen onBack={() => setCurrentView('home')} />;
      default:
        return (
          <HomeScreen
            students={students}
            onNavigate={(view) => setCurrentView(view)}
            onLogout={handleLogout}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-800 font-sans flex flex-col items-center justify-center p-0 md:p-6 selection:bg-indigo-500 selection:text-white">
      {/* Top Floating Control Toolbar (Desktop view mode toggle) */}
      <div className="hidden md:flex items-center gap-3 bg-slate-800/90 backdrop-blur-md px-4 py-2 rounded-full border border-slate-700 shadow-xl mb-4 text-xs text-slate-300 z-30">
        <span className="font-semibold text-slate-400">Mode Tampilan:</span>
        <button
          onClick={() => setIsMobileFrameMode(true)}
          className={`px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-all ${
            isMobileFrameMode
              ? 'bg-indigo-600 text-white font-bold shadow-xs'
              : 'hover:text-white hover:bg-slate-700'
          }`}
          id="mode-mobile-btn"
        >
          <Smartphone className="w-3.5 h-3.5" />
          Bingkai HP (Mobile)
        </button>

        <button
          onClick={() => setIsMobileFrameMode(false)}
          className={`px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-all ${
            !isMobileFrameMode
              ? 'bg-indigo-600 text-white font-bold shadow-xs'
              : 'hover:text-white hover:bg-slate-700'
          }`}
          id="mode-full-btn"
        >
          <Monitor className="w-3.5 h-3.5" />
          Layar Penuh (Web)
        </button>

        <div className="w-px h-4 bg-slate-700 mx-1" />

        <button
          onClick={handleResetSampleData}
          className="hover:text-indigo-400 flex items-center gap-1 transition-colors"
          title="Reset Data Sampel"
          id="reset-sample-data-btn"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Data
        </button>
      </div>

      {/* Main Container Wrapper */}
      {isMobileFrameMode ? (
        /* Mobile Device Frame Simulation (Matching Screenshot Exactly) */
        <div className="w-full max-w-[390px] h-[820px] max-h-[100vh] bg-slate-950 rounded-none sm:rounded-[48px] shadow-2xl border-0 sm:border-[8px] border-slate-800 flex flex-col overflow-hidden relative">
          {/* Top Mobile Status Bar (9:41, WiFi, Battery) */}
          <div className="bg-gradient-to-b from-indigo-700 to-indigo-600 text-white px-7 pt-3 pb-1 flex items-center justify-between text-xs font-semibold select-none z-30 shrink-0">
            <span>9:41</span>

            {/* Dynamic Island Notch */}
            <div className="w-24 h-4 bg-black rounded-full mx-auto" />

            <div className="flex items-center gap-1.5 text-white/90">
              <Signal className="w-3.5 h-3.5 fill-current" />
              <Wifi className="w-3.5 h-3.5" />
              <Battery className="w-4 h-4 fill-current" />
            </div>
          </div>

          {/* App View Screen */}
          <div className="flex-1 overflow-y-auto flex flex-col justify-between bg-slate-50 relative">
            <div className="flex-1 flex flex-col">{renderScreenContent()}</div>

            {/* Bottom Nav */}
            <BottomNav
              currentView={currentView}
              onNavigate={(view) => setCurrentView(view)}
            />
          </div>

          {/* Home Bar Indicator at bottom */}
          <div className="bg-white pb-2 pt-1 flex justify-center shrink-0 z-30">
            <div className="w-32 h-1 bg-slate-800 rounded-full" />
          </div>
        </div>
      ) : (
        /* Expanded Full Web Screen View */
        <div className="w-full max-w-lg min-h-[750px] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-slate-200 my-auto">
          <div className="flex-1 flex flex-col overflow-y-auto">
            {renderScreenContent()}
          </div>
          <BottomNav
            currentView={currentView}
            onNavigate={(view) => setCurrentView(view)}
          />
        </div>
      )}

      {/* Alert Modal Feedback */}
      <AlertModal
        isOpen={alertState.isOpen}
        type={alertState.type}
        title={alertState.title}
        message={alertState.message}
        confirmText={alertState.confirmText}
        cancelText={alertState.cancelText}
        onConfirm={alertState.onConfirm || (() => setAlertState((prev) => ({ ...prev, isOpen: false })))}
        onCancel={() => setAlertState((prev) => ({ ...prev, isOpen: false }))}
      />

      {/* Edit Student Modal */}
      <EditStudentModal
        student={editingStudent}
        isOpen={!!editingStudent}
        onClose={() => setEditingStudent(null)}
        onUpdate={handleUpdateStudent}
      />
    </div>
  );
}
