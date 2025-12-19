// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCW4qlLbufhuVBH4J-WAVgN9RfqHWLEiNc",
  authDomain: "my-fast-authorization-app.firebaseapp.com",
  projectId: "my-fast-authorization-app",
  storageBucket: "my-fast-authorization-app.firebasestorage.app",
  messagingSenderId: "460029189616",
  appId: "1:460029189616:web:1dab0e3f8745b4f954d135",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
