// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDwseTwpWB1Eapd_6uODu_UMXVwEQuOMeQ",
  authDomain: "tienda-electronica-9a86f.firebaseapp.com",
  projectId: "tienda-electronica-9a86f",
  storageBucket: "tienda-electronica-9a86f.firebasestorage.app",
  messagingSenderId: "771541737078",
  appId: "1:771541737078:web:a0ce3ee4c0a98310230957"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

//para el login
const auth = getAuth(app);

export { db, auth };