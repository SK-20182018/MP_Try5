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
  drinking:     ["Drinking water", "glasses", 0.25]
};

const userRef = u => db.collection("users").doc(u.uid);
const pad = n => String(n).padStart(2, "0");
const dayStr = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const todayStr = () => dayStr(new Date());
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function flash(msg) {
  const p = document.createElement("p");
  p.className = "flash";
  p.textContent = msg;
  document.querySelector("main").prepend(p);
  setTimeout(() => p.remove(), 4000);
}

function renderNav() {
  const pages = [["dashboard.html", "Dashboard"], ["log.html", "Log usage"], ["history.html", "History"],
                 ["household.html", "Household"], ["tips.html", "Tips"]];
  const here = location.pathname.split("/").pop() || "index.html";
  document.getElementById("top").innerHTML =
    `<a class="brand" href="dashboard.html">💧 AquaWise</a><nav>` +
    pages.map(([h, n]) => `<a href="${h}"${h === here ? ' aria-current="page"' : ""}>${n}</a>`).join("") +
    `<a href="#" id="logout">Log out</a></nav>`;
  document.getElementById("logout").onclick = e => { e.preventDefault(); auth.signOut(); };
}

// Runs cb(user) when logged in; otherwise sends the visitor to the login page.
function requireAuth(cb) {
  auth.onAuthStateChanged(u => {
    if (!u) { location.href = "index.html"; return; }
    renderNav();
    cb(u);
  });
}
