import { initializeApp } from
  "https://www.gstatic.com/firebasejs/11.7.3/firebase-app.js";

import { getAuth } from
  "https://www.gstatic.com/firebasejs/11.7.3/firebase-auth.js";

import { getDatabase } from
  "https://www.gstatic.com/firebasejs/11.7.3/firebase-database.js";

/*
 * Firebase configuration supplied for the project.
 * Restrict the API key to your authorized domains in Google Cloud Console.
 */
export const firebaseConfig = {
  apiKey: "AIzaSyAVgj3W5NtEWjK1fEMkbTWLu2cqJCDeWpY",
  authDomain: "atm-trackr.firebaseapp.com",
  projectId: "atm-trackr",
  storageBucket: "atm-trackr.firebasestorage.app",
  messagingSenderId: "600655166918",
  appId: "1:600655166918:web:e03fa61e173762bef6c6c7",
  measurementId: "G-E0PZBPYJFB"
};

export const firebaseApp = initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
export const database = getDatabase(firebaseApp);
