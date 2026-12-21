import { useState } from 'react';
import { ScrollView, Image, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import * as Location from 'expo-location';
import * as ImagePicker from 'expo-image-picker';
import { createReport, updateReport } from '../services/reports';
import { Button, Input, Chips } from '../components/ui';
import { C, JENIS, RISIKO, KECAMATAN } from '../assets/constants';

const today = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};
const kosong = () => ({ judul: '', jenis: '', kecamatan: '', desa: '', tanggal: today(), deskripsi: '', tingkat: '', lat: '', lng: '', foto: null });
const num = (v) => Number(String(v).trim().replace(',', '.') || NaN);

function validasi(f) {
  if (['judul', 'jenis', 'kecamatan', 'desa', 'deskripsi', 'tingkat'].some((k) => !f[k].trim())) return 'Semua isian wajib dilengkapi.';
  const d = new Date(`${f.tanggal}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(f.tanggal) || isNaN(d) || d.toISOString().slice(0, 10) !== f.tanggal || f.tanggal > today())
    return 'Tanggal harus valid (TTTT-BB-HH) dan tidak di masa depan.';
  const lat = num(f.lat), lng = num(f.lng);
  if (!(lat >= -7.85 && lat <= -7.1 && lng >= 108.5 && lng <= 109.45)) return 'Koordinat harus berada di sekitar Kabupaten Cilacap.';
}

export default function FormScreen({ route, navigation }) {
  const item = route.params?.item;
  const [f, setF] = useState(() => ({ ...kosong(), ...item }));
  const [busy, setBusy] = useState(false);
  const set = (k) => (v) => setF((old) => ({ ...old, [k]: v }));

  const gps = async () => {
    try {
      const { granted } = await Location.requestForegroundPermissionsAsync();
      if (!granted) return Alert.alert('Izin lokasi ditolak', 'Aktifkan izin lokasi atau isi koordinat manual.');
      const { coords } = await Location.getCurrentPositionAsync({});
      setF((old) => ({ ...old, lat: coords.latitude.toFixed(6), lng: coords.longitude.toFixed(6) }));
    } catch (e) { Alert.alert('GPS gagal', e.message); }
  };
  const foto = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.2, base64: true });
    if (res.canceled) return;
    const a = res.assets[0];
    if (a.base64.length > 2000000) return Alert.alert('Foto terlalu besar', 'Pilih foto lain.');
    set('foto')(`data:${a.mimeType || 'image/jpeg'};base64,${a.base64}`);
  };
  const simpan = async () => {
    const error = validasi(f);
    if (error) return Alert.alert('Periksa formulir', error);
    const { id, ...d } = { ...f, lat: num(f.lat), lng: num(f.lng) };
    setBusy(true);
    try {
      if (item) await updateReport(item.id, d);
      else { await createReport(d); setF(kosong()); }
      Alert.alert('Tersimpan', 'Laporan sudah disimpan.');
      if (item) navigation.goBack(); else navigation.navigate('Data');
    } catch (e) { Alert.alert('Gagal menyimpan', e.message); }
    setBusy(false);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={{ backgroundColor: C.bg }} contentContainerStyle={{ padding: 16, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
        <Input label="Judul kejadian" value={f.judul} onChangeText={set('judul')} />
        <Chips label="Jenis bencana" options={Object.keys(JENIS)} value={f.jenis} onChange={set('jenis')} />
        <Chips label="Kecamatan" options={KECAMATAN} value={f.kecamatan} onChange={set('kecamatan')} />
        <Input label="Desa atau kelurahan" value={f.desa} onChangeText={set('desa')} />
        <Input label="Tanggal (TTTT-BB-HH)" value={f.tanggal} onChangeText={set('tanggal')} />
        <Input label="Kronologi singkat" value={f.deskripsi} onChangeText={set('deskripsi')} multiline />
        <Chips label="Tingkat dampak" options={Object.keys(RISIKO)} value={f.tingkat} onChange={set('tingkat')} />
        <Input label="Latitude" value={String(f.lat)} onChangeText={set('lat')} keyboardType="numbers-and-punctuation" />
        <Input label="Longitude" value={String(f.lng)} onChangeText={set('lng')} keyboardType="numbers-and-punctuation" />
        <Button label="Ambil lokasi GPS" color={C.orange} onPress={gps} />
        {f.foto && <Image source={{ uri: f.foto }} style={{ height: 180, marginTop: 10, borderRadius: 8 }} />}
        <Button label="Pilih foto dokumentasi" onPress={foto} />
        <Button label={busy ? 'Menyimpan...' : 'Simpan laporan'} color={C.red} onPress={simpan} disabled={busy} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
