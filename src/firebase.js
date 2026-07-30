import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBXqud8d6BrCwAOrGuYIPcgJR2voGH-xeE",
  authDomain: "blood-bank-83d5b.firebaseapp.com",
  projectId: "blood-bank-83d5b",
  storageBucket: "blood-bank-83d5b.firebasestorage.app",
  messagingSenderId: "1009041768294",
  appId: "1:1009041768294:web:829e7df5144566ab7552a7",
  measurementId: "G-T5XJGEQ80W",
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);
export { app, analytics, auth, db };
