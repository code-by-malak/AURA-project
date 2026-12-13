
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyANVJRevjxHMJI0xJkxbG5g9Al1fwQQdFA",
  authDomain: "aura-8f576.firebaseapp.com",
  projectId: "aura-8f576",
  storageBucket: "aura-8f576.firebasestorage.app",
  messagingSenderId: "1045187431901",
  appId: "1:1045187431901:web:36ad07683b432bb74b7a34",
  measurementId: "G-43DNNDE1WJ"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);
