// firebase-config.js — v8 compatible
// ✅ Values already bhari hui hain

const firebaseConfig = {
  apiKey: "AIzaSyBDwfo7nn0YQq6Rg7WohvFBhaIFbtJ82Pk",
  authDomain: "qadri-iron-store.firebaseapp.com",
  projectId: "qadri-iron-store",
  storageBucket: "qadri-iron-store.firebasestorage.app",
  messagingSenderId: "947011353171",
  appId: "1:947011353171:web:513477c2fe1e569cb264a6"
};

// ─── Init ───
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();
const db = firebase.firestore();

// ─── Login guard ───
function guardPage() {
  const userData = localStorage.getItem('qadri_user');
  if (!userData) {
    window.location.href = 'index.html';
    return null;
  }
  try {
    return JSON.parse(userData);
  } catch (e) {
    localStorage.removeItem('qadri_user');
    window.location.href = 'index.html';
    return null;
  }
}

// ─── Logout ───
function doLogout() {
  localStorage.removeItem('qadri_user');
  if (typeof auth !== 'undefined') {
    auth.signOut().catch(() => {});
  }
  window.location.href = 'index.html';
}
