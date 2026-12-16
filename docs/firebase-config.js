// Firebase web app settings. These values are meant to be public: the Firestore security rules protect the data.
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyAuws33_VczjCcMtDCHcHV3jBLryj-3a1w",
  authDomain: "quest-log-d0845.firebaseapp.com",
  projectId: "quest-log-d0845",
  storageBucket: "quest-log-d0845.firebasestorage.app",
  messagingSenderId: "995765640497",
  appId: "1:995765640497:web:139a3f56c65f6a257ca410"
};

// AI model used to check proof photos.
window.QUEST_AI_MODEL = "gemini-3.5-flash-lite";

// App Check site key (Fraud Defense / reCAPTCHA Enterprise). Public and safe to publish.
// If App Check is registered with classic reCAPTCHA v3 instead, also set: window.RECAPTCHA_V3 = true;
window.RECAPTCHA_SITE_KEY = "6LcVHEkuAAAAANSuDPkffjd8AW9fQhTVVp0W9dmM";
window.RECAPTCHA_V3 = true; // classic reCAPTCHA v3 key
