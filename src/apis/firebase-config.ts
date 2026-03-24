import AsyncStorage from "@react-native-async-storage/async-storage";
import { getApp, getApps, initializeApp } from "firebase/app";
import {
    Auth, getAuth,
    // @ts-ignore
    getReactNativePersistence, initializeAuth, // los datos no se van a perder aunque la app cierre
} from "firebase/auth";
import { collection, getFirestore } from "firebase/firestore"; // storage de datos de usuarios
import { Platform } from "react-native";

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig); // verifica que no haya una app ya inicializada, si no la hay, la inicializa con la config dada

let auth: Auth; 
if (Platform.OS === 'web') { auth = getAuth(app); }
else { try { auth = initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) }); } 
       catch (e) { auth = getAuth(app); }
}

export { auth }; // esta variable se encarga de abrir la conexion con firebase y mantenerla abierta para que se pueda usar en toda la app
export const db = getFirestore(app); // storage de datos de usuarios
export const usersRef = collection(db, "users"); // son colecciones pq usamos base de datos no relacional
export const roomRef = collection(db, "rooms");