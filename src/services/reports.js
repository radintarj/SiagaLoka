import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { ref, onValue, push, update, remove } from 'firebase/database';
import { auth, db } from '../config/firebase';

export function useReports() {
  const [data, setData] = useState([]);
  useEffect(() => onValue(
    ref(db, 'reports'),
    (s) => setData(Object.entries(s.val() || {})
      .map(([id, v]) => ({ id, ...v }))
      .sort((a, b) => b.tanggal.localeCompare(a.tanggal))),
    (e) => Alert.alert('Gagal memuat data', e.message),
  ), []);
  return data;
}

export const createReport = (d) =>
  push(ref(db, 'reports'), { ...d, uid: auth.currentUser.uid, createdAt: Date.now() });
export const updateReport = (id, d) => update(ref(db, `reports/${id}`), { ...d, updatedAt: Date.now() });
export const deleteReport = (id) => remove(ref(db, `reports/${id}`));

export const seedReports = () => Promise.all([
  ['Banjir Sidareja', 'Banjir', 'Sidareja', 'Sidareja', '2026-12-10', 'Tinggi', -7.485, 108.79],
  ['Longsor Majenang', 'Tanah Longsor', 'Majenang', 'Sadahayu', '2026-11-28', 'Sedang', -7.26, 108.74],
  ['Kekeringan Kawunganten', 'Kekeringan', 'Kawunganten', 'Bojong', '2026-09-15', 'Rendah', -7.6, 108.92],
  ['Gelombang pasang Cilacap Selatan', 'Lainnya', 'Cilacap Selatan', 'Cilacap', '2026-12-01', 'Sedang', -7.737, 109.015],
].map(([judul, jenis, kecamatan, desa, tanggal, tingkat, lat, lng]) => createReport({
  judul: `[CONTOH] ${judul}`, jenis, kecamatan, desa, tanggal, tingkat, lat, lng,
  deskripsi: 'Data contoh fiktif untuk uji coba aplikasi.',
})));
