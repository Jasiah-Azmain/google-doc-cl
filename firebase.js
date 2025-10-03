import firebase from "firebase";

const firebaseConfig = {
  apiKey: "AIzaSyD1St2py37SdA6w7omAG2p3SIkh4BNBQig",
  authDomain: "doc-cl.firebaseapp.com",
  projectId: "doc-cl",
  storageBucket: "doc-cl.firebasestorage.app",
  messagingSenderId: "558204477285",
  appId: "1:558204477285:web:1f3168ff95cf4d98504b8c",
  measurementId: "G-01N0VZ6LN8",
};

const app = !firebase.apps.length
  ? firebase.initializeApp(firebaseConfig)
  : firebase.app();

const db = app.firestore();

export default db;
