// ===== KONFIGURASI FIREBASE — isi dari Firebase Console =====
// Project settings → Your apps → Web app → "SDK setup and configuration" → Config.
// Catatan: apiKey Firebase web BUKAN rahasia. Keamanan data dijaga oleh Firestore Security Rules,
// bukan oleh kerahasiaan key ini. Jangan pernah menaruh service account / private key di sini.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js';

export const firebaseConfig = {
  apiKey: 'AIzaSyAp7Xry4Ks2Y987ix-5ttanyIevChKDelo',
  authDomain: 'tracking-percobaan.firebaseapp.com',
  projectId: 'tracking-percobaan',
  appId: '1:950179175054:web:14d8c9ffa9cfa118fb47df'
};

export const isConfigured = () => Object.values(firebaseConfig).every(v => v && !String(v).startsWith('ISI'));
export const app = isConfigured() ? initializeApp(firebaseConfig) : null;
