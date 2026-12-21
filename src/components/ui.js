import { View, Text, Pressable, ScrollView, TextInput, StyleSheet } from 'react-native';
import { C } from '../assets/constants';

export const Card = ({ children, color, onPress }) => (
  <Pressable onPress={onPress} disabled={!onPress} style={[s.card, color && { borderLeftWidth: 5, borderLeftColor: color }]}>{children}</Pressable>
);
export const Title = ({ children }) => <Text style={s.title}>{children}</Text>;
export const Button = ({ label, onPress, color = C.blue, disabled }) => (
  <Pressable onPress={onPress} disabled={disabled} style={[s.btn, { backgroundColor: color, opacity: disabled ? 0.5 : 1 }]}>
    <Text style={s.btnText}>{label}</Text>
  </Pressable>
);
export const Input = ({ label, ...p }) => (
  <View>
    <Text style={s.label}>{label}</Text>
    <TextInput placeholderTextColor={C.muted} {...p} style={[s.input, p.multiline && { height: 90, textAlignVertical: 'top' }]} />
  </View>
);
export const Chips = ({ label, options, value, onChange }) => (
  <View style={{ marginVertical: 4 }}>
    {label && <Text style={s.label}>{label}</Text>}
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      {options.map((o) => (
        <Pressable key={o} onPress={() => onChange(o)} style={[s.chip, value === o && { backgroundColor: C.blue }]}>
          <Text style={{ color: value === o ? C.white : C.text }}>{o}</Text>
        </Pressable>
      ))}
    </ScrollView>
  </View>
);
const s = StyleSheet.create({
  card: { backgroundColor: C.white, borderRadius: 10, padding: 14, marginBottom: 10 },
  title: { fontSize: 17, fontWeight: '700', color: C.text, marginVertical: 8 },
  btn: { padding: 13, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  btnText: { color: C.white, fontWeight: '700' },
  label: { color: C.muted, marginTop: 8, marginBottom: 4 },
  input: { backgroundColor: C.white, borderWidth: 1, borderColor: C.line, borderRadius: 8, padding: 10, color: C.text },
  chip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 18, borderWidth: 1, borderColor: C.line, backgroundColor: C.white, marginRight: 6 },
});
