/**
 * UPLIFT DAILY BACKEND CONFIGURATION
 * * IMPORTANT: Replace the placeholder values below with your actual keys and configuration.
 */

// 1. GEMINI API KEY (for motivational quotes)
const LOCAL_GEMINI_API_KEY = "AIzaSyDDRnw_M8k79DYlD8fXVoyTP2BILYHjV64";

// 2. FIREBASE CONFIGURATION (for daily reset/persistence)
// Get this from your Firebase project console -> Project settings -> Add Web App
const LOCAL_FIREBASE_CONFIG = {
  apiKey: "AIzaSyBNm4jyw2QbP1hEX9Or3ccn-nC_i_CNLag",
  authDomain: "upliftdaily-14103.firebaseapp.com",
  projectId: "upliftdaily-14103",
  storageBucket: "upliftdaily-14103.firebasestorage.app",
  messagingSenderId: "15963235201",
  appId: "1:15963235201:web:79b5d1d4fdfd3b35b2be80",
  measurementId: "G-K570FXZLGW"
};

// Export to be used in index.html
export { LOCAL_GEMINI_API_KEY, LOCAL_FIREBASE_CONFIG };
