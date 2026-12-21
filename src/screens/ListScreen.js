import { useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { useReports } from '../services/reports';
import { Card, Chips, Input } from '../components/ui';
import { C, JENIS, KECAMATAN } from '../assets/constants';

export default function ListScreen({ navigation }) {
  const data = useReports();
  const [q, setQ] = useState('');
  const [jenis, setJenis] = useState('Semua');
  const [kec, setKec] = useState('Semua');
  const shown = data.filter((r) =>
    `${r.judul} ${r.desa} ${r.kecamatan}`.toLowerCase().includes(q.trim().toLowerCase()) &&
    (jenis === 'Semua' || r.jenis === jenis) && (kec === 'Semua' || r.kecamatan === kec));
  return (
    <View style={{ flex: 1, backgroundColor: C.bg, paddingHorizontal: 12 }}>
      <Input label="Cari lokasi" value={q} onChangeText={setQ} placeholder="Nama lokasi atau wilayah" />
      <Chips options={['Semua', ...Object.keys(JENIS)]} value={jenis} onChange={setJenis} />
      <Chips options={['Semua', ...KECAMATAN]} value={kec} onChange={setKec} />
      <FlatList data={shown} keyExtractor={(r) => r.id}
        ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 30 }}>Belum ada data yang cocok.</Text>}
        renderItem={({ item: r }) => (
          <Card color={JENIS[r.jenis]} onPress={() => navigation.navigate('Detail', { id: r.id })}>
            <Text style={{ fontWeight: '700' }}>{r.judul}</Text>
            <Text>{r.jenis}, dampak {r.tingkat.toLowerCase()}</Text>
            <Text style={{ color: C.muted }}>{r.desa}, {r.kecamatan} ({r.tanggal})</Text>
          </Card>
        )} />
    </View>
  );
}
