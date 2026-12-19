// Nöbet listesini tek bir Firestore belgesinde tutar ve cihazlar arasında canlı senkronlar.
import { firebaseConfig, ROSTER_DOC } from "./firebase-config.js";

const status = msg => {
  const el = document.getElementById("saveStatus");
  if (el) { el.textContent = msg; setTimeout(() => { if (el.textContent === msg) el.textContent = ""; }, 3000); }
};

if (firebaseConfig.apiKey) {
  const V = "11.0.2";
  const [{ initializeApp }, fs] = await Promise.all([
    import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`),
    import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`)
  ]);
  const db = fs.initializeFirestore(initializeApp(firebaseConfig), {
    localCache: fs.persistentLocalCache()
  });
  const ref = fs.doc(db, ...ROSTER_DOC);
  let first = true;

  window.nobetCloud = {
    push: ({ data, personGroups }) =>
      fs.setDoc(ref, { data, personGroups, updatedAt: fs.serverTimestamp() })
        .catch(e => { console.warn(e); status("Buluta kaydedilemedi"); })
  };

  fs.onSnapshot(ref, snap => {
    if (snap.metadata.hasPendingWrites) return; // kendi yazdığımız değişiklik
    if (!snap.exists()) {
      // Bulutta henüz liste yoksa bu cihazdakini yükle.
      if (first) window.nobetCloud.push(window.nobetLocalState());
    } else {
      window.nobetApplyRemote(snap.data());
      if (!first) status("Başka cihazdan güncellendi");
    }
    first = false;
  }, e => { console.warn(e); status("Bulut bağlantısı kurulamadı"); });
}
