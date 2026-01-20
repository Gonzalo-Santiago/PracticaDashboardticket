// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
    apiKey: "AIzaSyDl_6KuvfFPgvoTXnGkz4xz_ZVPv66tn40",
    authDomain: "mi-app-modular-gsg.firebaseapp.com",
    projectId: "mi-app-modular-gsg",
    storageBucket: "mi-app-modular-gsg.firebasestorage.app",
    messagingSenderId: "829432507933",
    appId: "1:829432507933:web:921c5d57a19b85b473a0f4",
    measurementId: "G-FDCMMN94ZD"
};

const app = initializeApp(firebaseConfig);

try {
    getAnalytics(app);
} catch (e) {
    
}

export const db = getFirestore(app);
export default app;