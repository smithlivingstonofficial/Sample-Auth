// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCp6jDul7fP3MPKg-OvrH4NR_2JEaoCsQI",
  authDomain: "sample-auth-80f05.firebaseapp.com",
  projectId: "sample-auth-80f05",
  storageBucket: "sample-auth-80f05.firebasestorage.app",
  messagingSenderId: "339286947567",
  appId: "1:339286947567:web:38cae3228f2d6272b84d1a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();