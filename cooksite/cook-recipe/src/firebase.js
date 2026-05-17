
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth"; 
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCV_OS_QJLHXINA63xUznM_VC3twkLqVjU",
  authDomain: "cook-e6b65.firebaseapp.com",
  projectId: "cook-e6b65",
  storageBucket: "cook-e6b65.firebasestorage.app",
  messagingSenderId: "729110603604",
  appId: "1:729110603604:web:6549fbe81a11d534f38ac1",
  measurementId: "G-0G98RV5DNT"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Експортуємо сервіси, щоб використовувати їх в інших файлах 
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;