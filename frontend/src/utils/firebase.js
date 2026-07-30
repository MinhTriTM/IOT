import { initializeApp, getApps, getApp } from 'firebase/app';
import { getDatabase, ref, onValue, set, push, update } from 'firebase/database';

// ============================================================================
// FIREBASE CLIENT SDK CONFIGURATION - FRONTEND PWA BTL_IOT
// Kết nối trực tiếp với Firebase Realtime Database thời gian thực
// ============================================================================

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyDummyKeyForBtlIotMushroomApp2026",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "btl-iot-van-chi-do.firebaseapp.com",
  databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL || "https://btl-iot-van-chi-do-default-rtdb.firebaseio.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "btl-iot-van-chi-do",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "btl-iot-van-chi-do.appspot.com",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "109876543210",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:109876543210:web:abcdef0123456789"
};

// Đảm bảo không tạo lại App trùng lặp
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Khởi tạo Firebase Realtime Database Instance
const database = getDatabase(app);

export { database, ref, onValue, set, push, update };
