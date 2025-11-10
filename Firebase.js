
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAj6mvWuavUwPAO3nCJ5G53TQeQREw3jWo",
  authDomain: "grow-ae0ae.firebaseapp.com",
  projectId: "grow-ae0ae",
  storageBucket: "grow-ae0ae.firebasestorage.app",
  messagingSenderId: "66833363861",
  appId: "1:66833363861:web:38075eceed12154cf6fc9c",
  measurementId: "G-Q2YHQLQW8D"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;

// Optional: make global for HTML pages
window.firebaseApp = app;
window.auth = auth;
window.db = db;
