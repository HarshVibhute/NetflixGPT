import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: "netflixgpt-65999.firebaseapp.com",
  projectId: "netflixgpt-65999",
  storageBucket: "netflixgpt-65999.firebasestorage.app",
  messagingSenderId: "227692930070",
  appId: "1:227692930070:web:a90b2cee420db5845a4137",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
