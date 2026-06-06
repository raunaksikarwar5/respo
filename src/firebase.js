import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

 const firebaseConfig = {
  apiKey: "AIzaSyDROe3I2ACYcqqSX4hp5yC_Ojmw_Obu1ec",
  authDomain: "authentication-b3c6d.firebaseapp.com",
  projectId: "authentication-b3c6d",
  storageBucket: "authentication-b3c6d.firebasestorage.app",
  messagingSenderId: "481203096445",
  appId: "1:481203096445:web:5d064c6e17ed946f6c9a14",
  measurementId: "G-F8Z1KXYYN8"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);