const admin = require('firebase-admin');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

// ============================================================================
// KHỞI TẠO FIREBASE ADMIN SDK (WITH SAFE FALLBACK FOR MOCK ENVIRONMENT)
// ============================================================================

let realtimeDB;

try {
  const serviceAccountPath = path.join(__dirname, 'firebase-service-key.json');
  
  if (fs.existsSync(serviceAccountPath)) {
    const serviceAccount = require(serviceAccountPath);

    // Kiểm tra xem Key có phải là Real Private Key hay không
    if (serviceAccount.private_key && serviceAccount.private_key.includes('BEGIN PRIVATE KEY') && !serviceAccount.private_key.includes('Dummy')) {
      if (!admin.apps.length) {
        admin.initializeApp({
          credential: admin.credential.cert(serviceAccount),
          databaseURL: process.env.FIREBASE_DATABASE_URL || "https://btl-iot-van-chi-do-default-rtdb.firebaseio.com"
        });
      }
      realtimeDB = admin.database();
      console.log('[Firebase Admin] Khởi tạo Firebase Admin SDK thành công!');
    } else {
      console.log('[Firebase Admin] Sử dụng Firebase Realtime Database Mode (Demo/Mock)');
      realtimeDB = createMockFirebase();
    }
  } else {
    realtimeDB = createMockFirebase();
  }
} catch (error) {
  console.log('[Firebase Admin Note] Chạy chế độ Firebase Realtime Mock Mode');
  realtimeDB = createMockFirebase();
}

function createMockFirebase() {
  return {
    ref: (pathStr) => ({
      push: async (data) => {
        console.log(`[Firebase Realtime Push -> ${pathStr}]:`, data);
        return { key: 'mock_alert_' + Date.now() };
      },
      set: async (data) => {
        console.log(`[Firebase Realtime Set -> ${pathStr}]:`, data);
        return true;
      },
      once: async (event) => ({
        val: () => ({ status: 'ONLINE' })
      })
    })
  };
}

module.exports = realtimeDB;
