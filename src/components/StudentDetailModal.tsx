import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, GraduationCap, IdCard, Phone, MapPin, Calendar, Edit, Trash2 } from 'lucide-react';
import { Student } from '../types';

interface StudentDetailModalProps {
  student: Student | null;
  onClose: () => void;
  onEdit: (student: Student) => void;
  onDelete: (studentId: string) => void;
}

export const StudentDetailModal: React.FC<StudentDetailModalProps> = ({
  student,
  onClose,
  onEdit,
  onDelete,
}) => {
  if (!student) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="w-full max-w-sm bg-white rounded-2xl p-6 shadow-xl relative overflow-hidden space-y-4"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-100 transition-colors"
            id="detail-close-btn"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Student Header */}
          <div className="flex items-center gap-4 pt-2">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-xl border-2 ${
              student.gender === 'Perempuan'
                ? 'bg-rose-100 text-rose-600 border-rose-200'
                : 'bg-indigo-100 text-indigo-600 border-indigo-200'
            }`}>
              {student.nama.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-800 text-base leading-snug">{student.nama}</h3>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    student.status === 'Aktif'
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-rose-100 text-rose-700'
                  }`}
                >
                  {student.status}
                </span>
              </div>
              <p className="text-xs text-indigo-600 font-medium">{student.kelas}</p>
              <p className="text-xs text-slate-400">NIS: {student.nis}</p>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Details List */}
          <div className="space-y-3 text-xs text-slate-600">
            <div className="flex items-center gap-3">
              <User className="w-4 h-4 text-indigo-500 shrink-0" />
              <span className="font-medium text-slate-500 w-24">Jenis Kelamin:</span>
              <span className="text-slate-800 font-semibold">{student.gender || '-'}</span>
            </div>

            <div className="flex items-center gap-3">
              <GraduationCap className="w-4 h-4 text-indigo-500 shrink-0" />
              <span className="font-medium text-slate-500 w-24">Kelas:</span>
              <span className="text-slate-800 font-semibold">{student.kelas}</span>
            </div>

            <div className="flex items-center gap-3">
              <IdCard className="w-4 h-4 text-indigo-500 shrink-0" />
              <span className="font-medium text-slate-500 w-24">NIS:</span>
              <span className="text-slate-800 font-semibold">{student.nis}</span>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-indigo-500 shrink-0" />
              <span className="font-medium text-slate-500 w-24">No. HP:</span>
              <span className="text-slate-800 font-semibold">{student.noHp || '-'}</span>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
              <span className="font-medium text-slate-500 w-24 shrink-0">Alamat:</span>
              <span className="text-slate-800 font-medium">{student.alamat || '-'}</span>
            </div>

            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 text-indigo-500 shrink-0" />
              <span className="font-medium text-slate-500 w-24">Ditambahkan:</span>
              <span className="text-slate-800">
                {new Date(student.createdAt).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2 pt-3">
            <button
              onClick={() => {
                onEdit(student);
                onClose();
              }}
              className="py-2.5 px-3 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 font-semibold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
              id="detail-edit-btn"
            >
              <Edit className="w-3.5 h-3.5" />
              Edit Siswa
            </button>
            <button
              onClick={() => {
                onDelete(student.id);
                onClose();
              }}
              className="py-2.5 px-3 bg-rose-50 hover:bg-rose-100 text-rose-600 font-semibold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
              id="detail-delete-btn"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Hapus Siswa
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
