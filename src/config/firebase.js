
import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyA79RRf8B7Dwu5I2VZ6gXiS0izXypyjZ-c",
  authDomain: "pgpbl-2026-ee2b3.firebaseapp.com",
  databaseURL: "https://pgpbl-2026-ee2b3-default-rtdb.firebaseio.com",
  projectId: "pgpbl-2026-ee2b3",
  storageBucket: "pgpbl-2026-ee2b3.firebasestorage.app",
  messagingSenderId: "22624606016",
  appId: "1:22624606016:web:28e0e7a637e922f1a88ca5",
  measurementId: "G-KJ2VRRSJF0"
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

export const db = getDatabase(app);
