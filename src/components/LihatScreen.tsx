import React, { useState } from 'react';
import { Search, Plus, ChevronRight, Download, Filter, RefreshCw, X } from 'lucide-react';
import { HeaderBar } from './HeaderBar';
import { Student } from '../types';
import { StudentDetailModal } from './StudentDetailModal';

interface LihatScreenProps {
  students: Student[];
  onBack: () => void;
  onNavigateAdd: () => void;
  onEditStudent: (student: Student) => void;
  onDeleteStudent: (studentId: string) => void;
  onResetSampleData: () => void;
}

export const LihatScreen: React.FC<LihatScreenProps> = ({
  students,
  onBack,
  onNavigateAdd,
  onEditStudent,
  onDeleteStudent,
  onResetSampleData,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClassFilter, setSelectedClassFilter] = useState('Semua');
  const [selectedStudentForDetail, setSelectedStudentForDetail] = useState<Student | null>(null);

  // Extract unique classes
  const allClasses = ['Semua', ...Array.from(new Set(students.map((s) => s.kelas)))];

  // Filter students based on search and selected class
  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.kelas.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.nis.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesClass =
      selectedClassFilter === 'Semua' || student.kelas === selectedClassFilter;

    return matchesSearch && matchesClass;
  });

  // Export to CSV helper
  const handleExportCSV = () => {
    const headers = ['ID,Nama,Kelas,NIS,Status,Gender,NoHP,Alamat\n'];
    const rows = students.map(
      (s) =>
        `"${s.id}","${s.nama}","${s.kelas}","${s.nis}","${s.status}","${s.gender || ''}","${s.noHp || ''}","${s.alamat || ''}"\n`
    );
    const blob = new Blob([...headers, ...rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `data_siswa_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  return (
    <div className="flex flex-col min-h-full bg-slate-50 relative pb-20">
      <HeaderBar
        title="Data Siswa"
        onBack={onBack}
        variant="purple"
        rightAction={
          <button
            onClick={handleExportCSV}
            title="Export CSV"
            className="p-1 rounded-full hover:bg-white/20 text-white transition-colors"
            id="export-csv-btn"
          >
            <Download className="w-5 h-5" />
          </button>
        }
      />

      <div className="p-4 space-y-3">
        {/* Search Input Bar */}
        <div className="bg-white rounded-xl p-2 border border-slate-200 shadow-xs flex items-center gap-2">
          <Search className="w-4 h-4 text-slate-400 shrink-0 ml-1" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama atau kelas..."
            className="w-full text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none bg-transparent"
            id="search-siswa-input"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-slate-400 hover:text-slate-600 p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Class Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
          <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0 mr-1" />
          {allClasses.map((kelas) => (
            <button
              key={kelas}
              onClick={() => setSelectedClassFilter(kelas)}
              className={`px-3 py-1 rounded-full whitespace-nowrap font-medium transition-colors ${
                selectedClassFilter === kelas
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
              id={`filter-chip-${kelas}`}
            >
              {kelas}
            </button>
          ))}
        </div>

        {/* Total results indicator */}
        <div className="flex items-center justify-between text-xs text-slate-500 px-1 pt-1">
          <span>Menampilkan {filteredStudents.length} siswa</span>
          {students.length === 0 && (
            <button
              onClick={onResetSampleData}
              className="text-indigo-600 font-medium hover:underline flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" />
              Muat Ulang Data Sampel
            </button>
          )}
        </div>

        {/* Student Cards List */}
        <div className="space-y-2.5">
          {filteredStudents.length > 0 ? (
            filteredStudents.map((student) => (
              <div
                key={student.id}
                onClick={() => setSelectedStudentForDetail(student)}
                className="bg-white rounded-2xl p-3.5 border border-slate-100 shadow-xs hover:border-indigo-200 hover:shadow-md transition-all cursor-pointer flex items-center justify-between group"
                id={`student-card-${student.id}`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  {/* Student Avatar Illustration Graphic */}
                  <div className="relative shrink-0">
                    <div className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm border-2 ${
                      student.gender === 'Perempuan'
                        ? 'bg-rose-100 text-rose-600 border-rose-200'
                        : 'bg-indigo-100 text-indigo-600 border-indigo-200'
                    }`}>
                      {student.nama.charAt(0)}
                    </div>
                  </div>

                  {/* Student Info */}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-slate-800 text-sm truncate group-hover:text-indigo-600 transition-colors">
                        {student.nama}
                      </h3>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                          student.status === 'Aktif'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-rose-100 text-rose-700'
                        }`}
                      >
                        {student.status}
                      </span>
                    </div>
                    <p className="text-xs text-indigo-600 font-medium mt-0.5">{student.kelas}</p>
                    <p className="text-[11px] text-slate-400">NIS: {student.nis}</p>
                  </div>
                </div>

                {/* Right Arrow */}
                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-500 group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
              </div>
            ))
          ) : (
            <div className="bg-white rounded-2xl p-8 text-center border border-dashed border-slate-200 mt-4 space-y-2">
              <p className="text-sm font-semibold text-slate-700">Tidak ada data siswa ditemukan</p>
              <p className="text-xs text-slate-400">Coba ubah kata kunci pencarian atau filter kelas.</p>
              <button
                onClick={onNavigateAdd}
                className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-2 bg-indigo-600 text-white font-semibold text-xs rounded-xl shadow-xs hover:bg-indigo-700"
              >
                <Plus className="w-4 h-4" />
                Tambah Siswa Baru
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Floating Action Button (+) */}
      <button
        onClick={onNavigateAdd}
        className="fixed bottom-16 right-5 w-12 h-12 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white rounded-full flex items-center justify-center shadow-lg shadow-indigo-300 transition-all z-20"
        id="fab-add-siswa-btn"
        aria-label="Tambah Siswa Baru"
      >
        <Plus className="w-6 h-6 stroke-[2.5]" />
      </button>

      {/* Student Detail Modal */}
      <StudentDetailModal
        student={selectedStudentForDetail}
        onClose={() => setSelectedStudentForDetail(null)}
        onEdit={(student) => onEditStudent(student)}
        onDelete={(studentId) => onDeleteStudent(studentId)}
      />
    </div>
  );
};
