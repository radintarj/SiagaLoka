import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../assets/constants';
import HomeScreen from '../screens/HomeScreen';
import MapScreen from '../screens/MapScreen';
import ListScreen from '../screens/ListScreen';
import DetailScreen from '../screens/DetailScreen';
import FormScreen from '../screens/FormScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const header = { headerStyle: { backgroundColor: C.red }, headerTintColor: C.white };

const DataStack = () => (
  <Stack.Navigator screenOptions={header}>
    <Stack.Screen name="Daftar" component={ListScreen} options={{ title: 'Data Bencana' }} />
    <Stack.Screen name="Detail" component={DetailScreen} />
    <Stack.Screen name="Edit" component={FormScreen} options={{ title: 'Edit Laporan' }} />
  </Stack.Navigator>
);

const tabs = [
  ['Beranda', HomeScreen, 'home'], ['Peta', MapScreen, 'map'], ['Data', DataStack, 'list'],
  ['Tambah', FormScreen, 'add-circle'], ['Profil', ProfileScreen, 'person'],
];

export default function AppNavigator() {
  return (
    <Tab.Navigator screenOptions={{ ...header, tabBarActiveTintColor: C.red }}>
      {tabs.map(([name, component, icon]) => (
        <Tab.Screen key={name} name={name} component={component} options={{
          headerShown: name !== 'Data',
          title: name === 'Beranda' ? 'SiagaLoka' : name,
          tabBarIcon: ({ color, size }) => <Ionicons name={icon} color={color} size={size} />,
        }} />
      ))}
    </Tab.Navigator>
  );
}
