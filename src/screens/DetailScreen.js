import { ScrollView, Text, Image, Alert } from 'react-native';
import { useReports, deleteReport } from '../services/reports';
import { auth } from '../config/firebase';
import { Button, Card, Title } from '../components/ui';
import { C } from '../assets/constants';

export default function DetailScreen({ route, navigation }) {
  const r = useReports().find((x) => x.id === route.params.id);
  if (!r) return <Text style={{ padding: 20 }}>Memuat data...</Text>;
  const hapus = () => Alert.alert('Hapus laporan?', r.judul, [
    { text: 'Batal' },
    { text: 'Hapus', style: 'destructive', onPress: () => deleteReport(r.id).then(navigation.goBack).catch((e) => Alert.alert('Gagal', e.message)) },
  ]);
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      {r.foto && <Image source={{ uri: r.foto }} style={{ height: 220, borderRadius: 10 }} />}
      <Title>{r.judul}</Title>
      {[['Jenis', r.jenis], ['Kecamatan', r.kecamatan], ['Desa/Kelurahan', r.desa], ['Tanggal', r.tanggal], ['Dampak', r.tingkat], ['Koordinat', `${r.lat}, ${r.lng}`], ['Kronologi', r.deskripsi]].map(([k, v]) => (
        <Card key={k}><Text style={{ color: C.muted }}>{k}</Text><Text>{v}</Text></Card>
      ))}
      {r.uid === auth.currentUser.uid && (<>
        <Button label="Edit laporan" onPress={() => navigation.navigate('Edit', { item: r })} />
        <Button label="Hapus laporan" color={C.red} onPress={hapus} />
      </>)}
    </ScrollView>
  );
}
