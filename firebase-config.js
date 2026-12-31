/* Which Firebase project holds readers' translations and votes.
   These values are meant to be public: they only say which project to talk to.
   What visitors may do is decided by the rules in firestore.rules.
   While this is null, translations are kept only in each visitor's own browser. */
const FIREBASE_CONFIG = null;
