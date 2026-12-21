import { useState } from 'react';
import { View, Text, Alert, ScrollView } from 'react-native';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { ref, update } from 'firebase/database';
import { auth, db } from '../config/firebase';
import { Button, Input } from '../components/ui';
import { C } from '../assets/constants';

export default function LoginScreen() {
  const [daftar, setDaftar] = useState(false);
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!email.trim() || pass.length < 6 || (daftar && !nama.trim()))
      return Alert.alert('Lengkapi data', 'Isi semua kolom. Kata sandi minimal 6 karakter.');
    setBusy(true);
    try {
      if (!daftar) return await signInWithEmailAndPassword(auth, email.trim(), pass);
      const { user } = await createUserWithEmailAndPassword(auth, email.trim(), pass);
      await updateProfile(user, { displayName: nama.trim() });
      await update(ref(db, `users/${user.uid}`), { nama: nama.trim() });
    } catch (e) {
      setBusy(false);
      Alert.alert('Gagal', e.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24, backgroundColor: C.bg }} keyboardShouldPersistTaps="handled">
      <View style={{ borderLeftWidth: 8, borderLeftColor: C.orange, paddingLeft: 12, marginBottom: 16 }}>
        <Text style={{ fontSize: 34, fontWeight: '900', color: C.red }}>SiagaLoka</Text>
        <Text style={{ color: C.blue }}>Informasi dan pemetaan risiko bencana Kabupaten Cilacap</Text>
      </View>
      {daftar && <Input label="Nama" value={nama} onChangeText={setNama} />}
      <Input label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <Input label="Kata sandi" value={pass} onChangeText={setPass} secureTextEntry />
      <Button label={daftar ? 'Daftar' : 'Masuk'} color={C.red} onPress={submit} disabled={busy} />
      <Button label={daftar ? 'Sudah punya akun? Masuk' : 'Buat akun baru'} onPress={() => setDaftar(!daftar)} />
    </ScrollView>
  );
}
