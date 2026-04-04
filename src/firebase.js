// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDhK0HlXvMy_nQxZ_6tZDssM-af8jk8xr4",
    authDomain: "obtech-f6235.firebaseapp.com",
    projectId: "obtech-f6235",
    storageBucket: "obtech-f6235.firebasestorage.app",
    messagingSenderId: "428370970221",
    appId: "1:428370970221:web:e70c7a856402c64f89e164",
    measurementId: "G-EDVSFPSBY1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);