// Firebase konsolu → Proje ayarları → Uygulamalarınız → Web uygulaması → "SDK kurulumu ve yapılandırması"
// bölümündeki değerleri buraya yapıştırın. Bu değerler gizli değildir; erişimi firestore.rules korur.
// apiKey boş kaldığı sürece uygulama yalnızca cihazda (localStorage) çalışır.
export const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

// Tüm cihazların paylaştığı Firestore belgesi.
export const ROSTER_DOC = ["rosters", "aralik-2026"];
