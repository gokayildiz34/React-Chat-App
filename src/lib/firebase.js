import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import{getStorage} from "firebase/storage";




const firebaseConfig = {
  apiKey: import.meta.env.VITE_API_KEY,
  authDomain: "reactchat-b2ae5.firebaseapp.com",
  projectId: "reactchat-b2ae5",
  storageBucket: "reactchat-b2ae5.firebasestorage.app",
  messagingSenderId: "716543366891",
  appId: "1:716543366891:web:aeba24ef34a4b64a7d10ae"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth()
export const db = getFirestore()
export const storage = getStorage()