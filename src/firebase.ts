import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, logEvent } from "firebase/analytics";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyCYjZ32Sdo_RFW0rc6krVpnJJSmkbTkoys",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "techsuccession-2e132.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "techsuccession-2e132",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "techsuccession-2e132.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "738144638883",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:738144638883:web:0c899c18883ad0afceec16",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-CHT9G8GMFH",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

export const trackEvent = (eventName: string, params?: object) => {
  if (analytics) {
    logEvent(analytics, eventName, params);
  }
};
