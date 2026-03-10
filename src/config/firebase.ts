// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence, getAuth, Auth } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCUKFuFLxxURBRWj38xX6H3tNQ9s-piuzM",
  authDomain: "smart-e-commerce-app-302b9.firebaseapp.com",
  projectId: "smart-e-commerce-app-302b9",
  storageBucket: "smart-e-commerce-app-302b9.firebasestorage.app",
  messagingSenderId: "159521534012",
  appId: "1:159521534012:web:d95bd4b6ffebfd1b795339"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

let auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (error) {
  auth = getAuth(app);
}
const db =getFirestore(app);
export { auth,db };