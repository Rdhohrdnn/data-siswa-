export interface Student {
  id: string;
  nama: string;
  kelas: string;
  nis: string;
  status: 'Aktif' | 'Non-Aktif';
  gender?: 'Laki-laki' | 'Perempuan';
  tanggalLahir?: string;
  noHp?: string;
  alamat?: string;
  createdAt: string;
}

export type ViewState = 'home' | 'tambah' | 'lihat' | 'hapus' | 'tentang';

export interface AlertModalState {
  isOpen: boolean;
  type: 'success' | 'danger' | 'info';
  title: string;
  message: string;
  onConfirm?: () => void;
}
