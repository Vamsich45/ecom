import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
    apiKey: "AIzaSyAsjezpm2JoVFx3MpSwR6zidsuKje8nAc4",
    authDomain: "ecom-5a2fe.firebaseapp.com",
    projectId: "ecom-5a2fe",
    storageBucket: "ecom-5a2fe.firebasestorage.app",
    messagingSenderId: "261699549966",
    appId: "1:261699549966:web:4488329c3a7a12416db55f",
    measurementId: "G-CTCPSJFT4T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;

export default app;
