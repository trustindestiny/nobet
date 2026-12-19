// Firebase konsolu → Proje ayarları → Uygulamalarınız → Web uygulaması → "SDK kurulumu ve yapılandırması"
// bölümündeki değerleri buraya yapıştırın. Bu değerler gizli değildir; erişimi firestore.rules korur.
// apiKey boş kaldığı sürece uygulama yalnızca cihazda (localStorage) çalışır.
export const firebaseConfig = {
  apiKey: "AIzaSyAbA-wEKEHR0VwsPHrbhhmzwmJEY5i_Dk4",
  authDomain: "nobet-asistani.firebaseapp.com",
  projectId: "nobet-asistani",
  storageBucket: "nobet-asistani.firebasestorage.app",
  messagingSenderId: "507047613531",
  appId: "1:507047613531:web:fb79b4ae94737146ba5b7e"
};

// Tüm cihazların paylaştığı Firestore belgesi.
export const ROSTER_DOC = ["rosters", "aralik-2026"];
