import { ScrollView, Text, View, Alert } from 'react-native';
import { useReports, seedReports } from '../services/reports';
import { Card, Title, Button } from '../components/ui';
import { C, JENIS, RISIKO } from '../assets/constants';
import risk from '../assets/geo/risk.json';

export default function HomeScreen({ navigation }) {
  const data = useReports();
  const count = (key, val) => data.filter((r) => r[key] === val).length;
  return (
    <ScrollView style={{ backgroundColor: C.bg }} contentContainerStyle={{ padding: 16 }}>
      <View style={{ backgroundColor: C.blue, borderRadius: 14, padding: 20 }}>
        <Text style={{ color: C.white, fontSize: 44, fontWeight: '900' }}>{data.length}</Text>
        <Text style={{ color: C.white }}>kejadian bencana terdaftar di Cilacap</Text>
      </View>
      <Button label="Buka peta risiko" color={C.red} onPress={() => navigation.navigate('Peta')} />
      <Button label="Lihat informasi bencana" color={C.orange} onPress={() => navigation.navigate('Data')} />
      <Title>Kejadian per jenis</Title>
      {Object.entries(JENIS).map(([j, c]) => <Card key={j} color={c}><Text>{j}: {count('jenis', j)}</Text></Card>)}
      <Title>Ringkasan tingkat risiko</Title>
      {Object.entries(RISIKO).map(([t, c]) => (
        <Card key={t} color={c}>
          <Text>{t}: {risk.features.filter((f) => f.properties.risiko === t).length} zona, {count('tingkat', t)} laporan</Text>
        </Card>
      ))}
      <Title>Wilayah rawan (data contoh)</Title>
      {risk.features.map(({ properties: p }) => (
        <Card key={p.kecamatan} color={RISIKO[p.risiko]}><Text>{p.kecamatan}: {p.jenis}, risiko {p.risiko.toLowerCase()}</Text></Card>
      ))}
      <Title>Kejadian terbaru</Title>
      {data.slice(0, 3).map((r) => (
        <Card key={r.id} color={JENIS[r.jenis]} onPress={() => navigation.navigate('Data', { screen: 'Detail', params: { id: r.id }, initial: false })}>
          <Text style={{ fontWeight: '700' }}>{r.judul}</Text>
          <Text style={{ color: C.muted }}>{r.kecamatan}, {r.tanggal}</Text>
        </Card>
      ))}
      {!data.length && <Button label="Muat data contoh" onPress={() => seedReports().catch((e) => Alert.alert('Gagal', e.message))} />}
    </ScrollView>
  );
}
