// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBKfjtJd-MxicPkIDORUrPloIuRkLNCjzM",
  authDomain: "expo-otp-auth-70be4.firebaseapp.com",
  projectId: "expo-otp-auth-70be4",
  storageBucket: "expo-otp-auth-70be4.firebasestorage.app",
  messagingSenderId: "606833663788",
  appId: "1:606833663788:web:91b8267991f7a71cde9689",
  measurementId: "G-EW8YWPQWTH"
};

// Initialize Firebase






const app = initializeApp(firebaseConfig);

// ✅ EXPORT AUTH (THIS WAS MISSING)
export const auth = getAuth(app);
export { firebaseConfig };