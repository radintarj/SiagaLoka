import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { auth } from './src/config/firebase';
import AppNavigator from './src/navigation/AppNavigator';
import LoginScreen from './src/screens/LoginScreen';

export default function App() {
  const [user, setUser] = useState(undefined);
  useEffect(() => onAuthStateChanged(auth, setUser), []);
  if (user === undefined) return null;
  return (
    <SafeAreaProvider>
      <NavigationContainer>{user ? <AppNavigator /> : <LoginScreen />}</NavigationContainer>
    </SafeAreaProvider>
  );
}
