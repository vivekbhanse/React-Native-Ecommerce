// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth"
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

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
export {auth}