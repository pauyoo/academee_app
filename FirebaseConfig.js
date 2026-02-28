import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// Change this import slightly:
import { getAuth, getReactNativePersistence, initializeAuth } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCtInuUE-TjEUvYxTQQ4DNhG7QTdYtEEh0",
  authDomain: "academee-ce9ce.firebaseapp.com",
  projectId: "academee-ce9ce",
  storageBucket: "academee-ce9ce.firebasestorage.app",
  messagingSenderId: "633189409323",
  appId: "1:633189409323:web:a4e56a6c9fd5f81baf806e",
  measurementId: "G-6028F5YY7Q"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app,{
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

export const db = getFirestore(app);