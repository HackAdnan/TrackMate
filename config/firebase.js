import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDMXgGzdD2IWlZYyeWzGYEVHD5Ueh9Dl_c",
  authDomain: "webapp-7a9b2.firebaseapp.com",
  projectId: "webapp-7a9b2",
  storageBucket: "webapp-7a9b2.firebasestorage.app",
  messagingSenderId: "185345339050",
  appId: "1:185345339050:web:044cd40388fb99ebe2ead3"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);