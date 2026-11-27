import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {getAuth} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {getFirestore} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
// 1) ايميلك انت (الأدمن) - لازم يكون نفسه بملف firestore.rules
export const ADMIN_EMAIL = "your@email.com";
// 2) الصق هون إعدادات Firebase (Project settings > Your apps > Web)
const cfg = {
  apiKey: "PASTE", authDomain: "PASTE", projectId: "PASTE",
  storageBucket: "PASTE", messagingSenderId: "PASTE", appId: "PASTE"
};
export const app = initializeApp(cfg);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const isAdmin = e => (e||"").toLowerCase() === ADMIN_EMAIL.toLowerCase();
export const TRIAL_DAYS = 15;
export const PRICE = "5$";
export const CONTACT = "واتساب: 00000000"; // رقمك للتجديد
export function status(u){
  const now = Date.now();
  const c = u.createdAt?.toDate ? u.createdAt.toDate().getTime() : now;
  const p = u.paidUntil?.toDate ? u.paidUntil.toDate().getTime() : 0;
  if(!u.active) return {s:"off", days:0};
  if(now < p) return {s:"paid", days:Math.ceil((p-now)/864e5)};
  if(now < c + TRIAL_DAYS*864e5) return {s:"trial", days:Math.ceil((c+TRIAL_DAYS*864e5-now)/864e5)};
  return {s:"expired", days:0};
}
export const COUNTRY = "963"; // رمز دولتك (سوريا 963)
export function normPhone(v){let d=String(v).replace(/\D/g,"");if(d.startsWith("00"))d=d.slice(2);else if(d.startsWith("0"))d=COUNTRY+d.slice(1);return d}
