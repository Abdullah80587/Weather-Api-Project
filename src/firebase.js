// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAfP0VLgpWWakL_a2gcoDRERCjuGwRgxBI",
  authDomain: "weather-api-4c1a4.firebaseapp.com",
  projectId: "weather-api-4c1a4",
  storageBucket: "weather-api-4c1a4.firebasestorage.app",
  messagingSenderId: "429554284757",
  appId: "1:429554284757:web:a304286d115b48e8e24a5c",
  measurementId: "G-VW4WVFFZHS",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);

// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";

// const firebaseConfig = {
//   apiKey: "AIzaSyAfP0VLgpWWakL_a2gcoDRERCjuGwRgxBI",
//   authDomain: "weather-api-4c1a4.firebaseapp.com",
//   projectId: "weather-api-4c1a4",
//   storageBucket: "weather-api-4c1a4.firebasestorage.app",
//   messagingSenderId: "429554284757",
//   appId: "1:429554284757:web:a304286d115b48e8e24a5c",
//   measurementId: "G-VW4WVFFZHS",
//   // paste your full config from the Firebase console
// };

// const app = initializeApp(firebaseConfig);
// export const analytics = getAnalytics(app);
