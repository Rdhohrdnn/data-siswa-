import React, { useState } from 'react';
import { Trash2, AlertTriangle, ChevronDown, UserX } from 'lucide-react';
import { HeaderBar } from './HeaderBar';
import { Student } from '../types';

interface HapusScreenProps {
  students: Student[];
  onBack: () => void;
  onDelete: (studentId: string) => void;
}

export const HapusScreen: React.FC<HapusScreenProps> = ({ students, onBack, onDelete }) => {
  const [selectedStudentId, setSelectedStudentId] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState('');

  const selectedStudent = students.find((s) => s.id === selectedStudentId);

  const handleDeleteClick = () => {
    if (!selectedStudentId) {
      setErrorMsg('Pilih siswa yang ingin dihapus terlebih dahulu');
      return;
    }
    setErrorMsg('');
    onDelete(selectedStudentId);
    setSelectedStudentId('');
  };

  return (
    <div className="flex flex-col min-h-full bg-slate-50">
      <HeaderBar title="Hapus Siswa" onBack={onBack} variant="red" />

      <div className="p-5 flex-1 max-w-md mx-auto w-full space-y-5">
        {/* Banner Graphic & Message */}
        <div className="flex flex-col items-center text-center pt-2">
          {/* Danger Illustration Badge */}
          <div className="relative mb-3">
            <div className="w-20 h-20 bg-rose-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-rose-200">
              <Trash2 className="w-10 h-10 stroke-[2]" />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-amber-500 text-white rounded-full p-1.5 shadow-md border-2 border-white">
              <AlertTriangle className="w-4 h-4 fill-amber-500 text-white" />
            </div>
          </div>

          <h2 className="text-xl font-bold text-slate-800">Hapus Data Siswa</h2>
          <p className="text-xs text-slate-500 max-w-xs mt-1 leading-relaxed">
            Pilih data siswa yang ingin dihapus dari daftar.
          </p>
        </div>

        {/* Form Selection Card */}
        <div className="bg-white rounded-2xl p-5 shadow-xs border border-slate-100 space-y-4">
          {errorMsg && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-600 text-xs font-medium">
              {errorMsg}
            </div>
          )}

          {/* Select Dropdown */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 block">Pilih Siswa</label>
            <div className="relative">
              <select
                value={selectedStudentId}
                onChange={(e) => {
                  setSelectedStudentId(e.target.value);
                  setErrorMsg('');
                }}
                className="w-full py-3 pl-3.5 pr-10 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 text-slate-800 appearance-none font-medium"
                id="select-hapus-siswa-dropdown"
              >
                <option value="">-- Pilih siswa --</option>
                {students.map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.nama} ({student.kelas}) - NIS: {student.nis}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Preview Selected Student Card */}
          {selectedStudent && (
            <div className="p-3.5 bg-rose-50/70 border border-rose-100 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-rose-100 text-rose-600 font-bold text-xs flex items-center justify-center shrink-0">
                  {selectedStudent.nama.charAt(0)}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">{selectedStudent.nama}</h4>
                  <p className="text-[11px] text-rose-700 font-medium">{selectedStudent.kelas} • NIS: {selectedStudent.nis}</p>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-200 text-rose-800">
                {selectedStudent.status}
              </span>
            </div>
          )}

          {/* Delete Button */}
          <button
            onClick={handleDeleteClick}
            disabled={!selectedStudentId}
            className={`w-full py-3 px-4 font-semibold rounded-xl text-sm transition-all flex items-center justify-center gap-2 shadow-md ${
              selectedStudentId
                ? 'bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white shadow-rose-200 cursor-pointer'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
            }`}
            id="hapus-data-confirm-btn"
          >
            <UserX className="w-4 h-4" />
            Hapus Data
          </button>
        </div>

        {students.length === 0 && (
          <div className="text-center p-4 text-xs text-slate-400">
            Belum ada data siswa untuk dihapus.
          </div>
        )}
      </div>
    </div>
  );
};
