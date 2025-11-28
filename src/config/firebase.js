import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCCdVVDU59tDSQ6Pk6L-wRfcche8kdoe5U",
  authDomain: "dermoassist-1dc61.firebaseapp.com",
  projectId: "dermoassist-1dc61",
  storageBucket: "dermoassist-1dc61.firebasestorage.app",
  messagingSenderId: "723492224226",
  appId: "1:723492224226:web:fe72a14a7d524c4bfe32bb",
  measurementId: "G-LL324X6DKJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;

