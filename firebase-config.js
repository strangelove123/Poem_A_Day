/* Which Firebase project holds readers' translations and votes.
   These values are meant to be public: they only say which project to talk to.
   What visitors may do is decided by the rules in firestore.rules.
   If this is set to null, translations are kept only in each visitor's own browser. */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCizdDslcuqnbTWz1EtvF32JhEcoIRLEk4",
  authDomain: "poem-a-day-bfd89.firebaseapp.com",
  projectId: "poem-a-day-bfd89",
  storageBucket: "poem-a-day-bfd89.firebasestorage.app",
  messagingSenderId: "757468915738",
  appId: "1:757468915738:web:6f34c71b46f2ac655d49a3"
};
