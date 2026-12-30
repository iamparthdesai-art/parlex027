import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBJmRXzkUkTMEYWFFo1Gk8W0BMVwCz1luw",
  authDomain: "parlex027.firebaseapp.com",
  projectId: "parlex027",
  storageBucket: "parlex027.firebasestorage.app",
  messagingSenderId: "252377088675",
  appId: "1:252377088675:web:2e378245e31793b58c3516",
  measurementId: "G-8JXTX4HBBW"
};
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
