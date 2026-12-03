// AquaWise shared code: Firebase setup, activity table, nav, helpers.
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// key: [label, unit, litres per unit]. Rough household estimates - edit freely.
const ACTIVITIES = {
  shower:       ["Shower (running)", "minutes", 9],
  bucket_bath:  ["Bucket bath", "baths", 20],
  brush_tap:    ["Brushing teeth, tap on", "times", 6],
  brush_mug:    ["Brushing teeth, using mug", "times", 1],
  toilet:       ["Toilet flush", "flushes", 6],
  handwash:     ["Washing hands", "times", 2],
  dishes:       ["Washing dishes", "sessions", 20],
  cooking:      ["Cooking a meal", "meals", 10],
  washing_mc:   ["Washing machine", "loads", 50],
  washing_hand: ["Hand-washing clothes", "loads", 40],
  mopping:      ["Mopping floors", "times", 10],
  garden_hose:  ["Watering plants (hose)", "minutes", 10],
  garden_can:   ["Watering plants (can)", "cans", 5],
  car_wash:     ["Washing a vehicle", "washes", 100],
  drinking:     ["Drinking water", "glasses", 0.25],
  other:        ["Other (enter litres directly)", "litres", 1]
};

const userRef = u => db.collection("users").doc(u.uid);
const pad = n => String(n).padStart(2, "0");
const dayStr = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const todayStr = () => dayStr(new Date());
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "
