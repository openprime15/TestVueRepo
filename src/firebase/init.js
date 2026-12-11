import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
var config = {
  apiKey: process.env.VUE_APP_FIREBASE_KEY,
  authDomain: "t4ir-blockchain-testprime.firebaseapp.com",
  databaseURL: "https://t4ir-blockchain-testprime.firebaseio.com",
  projectId: "t4ir-blockchain-testprime",
  storageBucket: process.env.VUE_APP_FIREBASE_STORAGE,
  messagingSenderId: "350660345449",
  appId: "1:350660345449:web:e3bd9365e440cdc1306cf8",
  measurementId: "G-2M1FGCNFFQ",
};
// Initialize Firebase (reuse the app initialized in main.js when present)
const firebaseApp = getApps().length ? getApp() : initializeApp(config);

export default getFirestore(firebaseApp);
