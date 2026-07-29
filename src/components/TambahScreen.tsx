import React, { useState } from 'react';
import { User, GraduationCap, IdCard, Save, Phone, MapPin } from 'lucide-react';
import { HeaderBar } from './HeaderBar';
import { Student } from '../types';

interface TambahScreenProps {
  onBack: () => void;
  onSave: (studentData: Omit<Student, 'id' | 'createdAt'>) => void;
}

export const TambahScreen: React.FC<TambahScreenProps> = ({ onBack, onSave }) => {
  const [nama, setNama] = useState('');
  const [kelas, setKelas] = useState('');
  const [nis, setNis] = useState('');
  const [status, setStatus] = useState<'Aktif' | 'Non-Aktif'>('Aktif');
  const [gender, setGender] = useState<'Laki-laki' | 'Perempuan'>('Laki-laki');
  const [noHp, setNoHp] = useState('');
  const [alamat, setAlamat] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama.trim()) {
      setErrorMsg('Nama siswa tidak boleh kosong');
      return;
    }
    if (!kelas.trim()) {
      setErrorMsg('Kelas tidak boleh kosong');
      return;
    }

    setErrorMsg('');
    onSave({
      nama: nama.trim(),
      kelas: kelas.trim(),
      nis: nis.trim() || `-`,
      status,
      gender,
      noHp: noHp.trim(),
      alamat: alamat.trim(),
    });
  };

  return (
    <div className="flex flex-col min-h-full bg-slate-50">
      <HeaderBar title="Tambah Siswa" onBack={onBack} variant="purple" />

      <div className="p-5 flex-1 max-w-md mx-auto w-full">
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-5 shadow-xs border border-slate-100 space-y-5">
          {errorMsg && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-600 text-xs font-medium">
              {errorMsg}
            </div>
          )}

          {/* Nama Siswa */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 block">
              Nama Siswa <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <User className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                placeholder="Masukkan nama siswa"
                className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-slate-800 placeholder:text-slate-400"
                required
                id="input-nama-siswa"
              />
            </div>
          </div>

          {/* Kelas */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 block">
              Kelas <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <GraduationCap className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={kelas}
                onChange={(e) => setKelas(e.target.value)}
                placeholder="Masukkan kelas (contoh: XII MIPA 1)"
                className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-slate-800 placeholder:text-slate-400"
                required
                id="input-kelas-siswa"
              />
            </div>
          </div>

          {/* NIS (Opsional) */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 block">
              NIS <span className="text-slate-400 font-normal">(Opsional)</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <IdCard className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={nis}
                onChange={(e) => setNis(e.target.value)}
                placeholder="Masukkan NIS"
                className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-slate-800 placeholder:text-slate-400"
                id="input-nis-siswa"
              />
            </div>
          </div>

          {/* Jenis Kelamin & Status Grid */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            {/* Jenis Kelamin */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 block">Jenis Kelamin</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as 'Laki-laki' | 'Perempuan')}
                className="w-full py-2.5 px-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800"
                id="select-gender-siswa"
              >
                <option value="Laki-laki">Laki-laki</option>
                <option value="Perempuan">Perempuan</option>
              </select>
            </div>

            {/* Status */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 block">Status Siswa</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as 'Aktif' | 'Non-Aktif')}
                className="w-full py-2.5 px-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800"
                id="select-status-siswa"
              >
                <option value="Aktif">Aktif</option>
                <option value="Non-Aktif">Non-Aktif</option>
              </select>
            </div>
          </div>

          {/* No HP (Optional) */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 block">
              No. HP <span className="text-slate-400 font-normal">(Opsional)</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Phone className="w-4 h-4" />
              </div>
              <input
                type="tel"
                value={noHp}
                onChange={(e) => setNoHp(e.target.value)}
                placeholder="081234567890"
                className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-slate-800 placeholder:text-slate-400"
                id="input-nohp-siswa"
              />
            </div>
          </div>

          {/* Alamat (Optional) */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 block">
              Alamat <span className="text-slate-400 font-normal">(Opsional)</span>
            </label>
            <div className="relative">
              <div className="absolute top-3 left-0 pl-3.5 flex items-start pointer-events-none text-slate-400">
                <MapPin className="w-4 h-4" />
              </div>
              <textarea
                rows={2}
                value={alamat}
                onChange={(e) => setAlamat(e.target.value)}
                placeholder="Masukkan alamat tempat tinggal"
                className="w-full pl-10 pr-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-slate-800 placeholder:text-slate-400 resize-none"
                id="input-alamat-siswa"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold rounded-xl text-sm transition-all flex items-center justify-center gap-2 shadow-md shadow-indigo-200"
              id="submit-simpan-siswa-btn"
            >
              <Save className="w-4 h-4" />
              Simpan Data
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
