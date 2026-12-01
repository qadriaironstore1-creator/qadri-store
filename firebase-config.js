// firebase-config.js
// Firebase 9.22.2 compat ke liye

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

// ─── Login Guard ───
function guardPage() {
  // 1) localStorage se check
  const userData = localStorage.getItem('qadri_user');
  if (userData) {
    try {
      const u = JSON.parse(userData);
      if (u && u.email) return u;
    } catch (e) {
      localStorage.removeItem('qadri_user');
    }
  }
  // 2) Firebase auth session se check
  const current = firebase.auth().currentUser;
  if (current && current.email) {
    return { email: current.email, uid: current.uid };
  }
  // 3) Kuch nahi mila — login pe bhejo
  window.location.href = 'index.html';
  return null;
}

// ─── Logout ───
function doLogout() {
  localStorage.removeItem('qadri_user');
  try { firebase.auth().signOut(); } catch (e) {}
  window.location.href = 'index.html';
}
