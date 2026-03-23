import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyApoLj79yKY7DDgiYd_qY0GL1e_btIOSgA",
  authDomain: "adoptapet-1926e.firebaseapp.com",
  projectId: "adoptapet-1926e",
  storageBucket: "adoptapet-1926e.firebasestorage.app",
  messagingSenderId: "934134604794",
  appId: "1:934134604794:web:717d84e388be9e89417a43",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
