import { useEffect, useState } from 'react';
import { ScrollView, Image, Text, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { signOut } from 'firebase/auth';
import { ref, onValue, update } from 'firebase/database';
import { auth, db } from '../config/firebase';
import { useReports } from '../services/reports';
import { Button, Card } from '../components/ui';
import { C } from '../assets/constants';

export default function ProfileScreen() {
  const u = auth.currentUser;
  const [p, setP] = useState({});
  const jumlah = useReports().filter((r) => r.uid === u.uid).length;
  useEffect(() => onValue(ref(db, `users/${u.uid}`), (s) => setP(s.val() || {})), []);

  const ganti = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.2, base64: true });
    if (!res.canceled) update(ref(db, `users/${u.uid}`), { foto: `data:image/jpeg;base64,${res.assets[0].base64}` })
      .catch((e) => Alert.alert('Gagal', e.message));
  };
  const nama = p.nama || u.displayName || 'Pengguna';
  return (
    <ScrollView style={{ backgroundColor: C.bg }} contentContainerStyle={{ padding: 16 }}>
      {p.foto
        ? <Image source={{ uri: p.foto }} style={{ width: 110, height: 110, borderRadius: 55, alignSelf: 'center' }} />
        : <Text style={{ alignSelf: 'center', fontSize: 60, color: C.blue }}>{nama[0].toUpperCase()}</Text>}
      <Text style={{ textAlign: 'center', fontSize: 20, fontWeight: '700' }}>{nama}</Text>
      <Text style={{ textAlign: 'center', color: C.muted, marginBottom: 12 }}>{u.email}</Text>
      <Card><Text>ID akun: {u.uid}</Text><Text>Terdaftar: {u.metadata.creationTime}</Text><Text>Laporan saya: {jumlah}</Text></Card>
      <Button label="Ganti foto profil" onPress={ganti} />
      <Button label="Logout" color={C.red} onPress={() => signOut(auth)} />
    </ScrollView>
  );
}
