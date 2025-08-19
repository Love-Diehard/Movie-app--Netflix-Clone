// firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBPrVx2lxkdAolesTftCEKwUExTBTaEF6E",
  authDomain: "fir-1-81e82.firebaseapp.com",
  projectId: "fir-1-81e82",
  storageBucket: "fir-1-81e82.appspot.com",
  messagingSenderId: "742963643862",
  appId: "1:742963643862:web:80ce56692f8201ec1f1077",
  measurementId: "G-R22DCVSKPP",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app); // ✅ Add Firestore export
