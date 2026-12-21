import { useState } from 'react';
import { View } from 'react-native';
import { useReports } from '../services/reports';
import LeafletMap from '../components/LeafletMap';
import { Chips } from '../components/ui';
import { JENIS, KECAMATAN } from '../assets/constants';

export default function MapScreen() {
  const reports = useReports();
  const [jenis, setJenis] = useState('Semua');
  const [kecamatan, setKecamatan] = useState('Semua');
  const [layer, setLayer] = useState('Zona risiko tampil');
  return (
    <View style={{ flex: 1 }}>
      <View style={{ paddingHorizontal: 8 }}>
        <Chips options={['Semua', ...Object.keys(JENIS)]} value={jenis} onChange={setJenis} />
        <Chips options={['Semua', ...KECAMATAN]} value={kecamatan} onChange={setKecamatan} />
        <Chips options={['Zona risiko tampil', 'Zona risiko disembunyikan']} value={layer} onChange={setLayer} />
      </View>
      <LeafletMap reports={reports} jenis={jenis} kecamatan={kecamatan} showRisk={layer === 'Zona risiko tampil'} />
    </View>
  );
}
