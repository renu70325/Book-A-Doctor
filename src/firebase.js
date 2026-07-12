import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD_KWo5wHvCjYESp7ZK2IdLQ8jAZgtSeOU",
  authDomain: "health-care-a581e.firebaseapp.com",
  projectId: "health-care-a581e",
  storageBucket: "health-care-a581e.firebasestorage.app",
  messagingSenderId: "971499648526",
  appId: "1:971499648526:web:851cec3cf813d520802e5f",
  measurementId: "G-E08P1TTK26",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);