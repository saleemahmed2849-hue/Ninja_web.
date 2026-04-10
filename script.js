/* ============================================================
   Ninja Esports — script.js
   - APK download logic
   - WhatsApp channel link handler
   - Ban system (Firebase-ready scaffold)
   - UI enhancements
   ============================================================ */

/* ── Config ── */
const CONFIG = {
  APK_URL: "https://github.com/saleemahmed2849-hue/Ninjaraw/raw/refs/heads/main/ninja.esports.apk",
  WHATSAPP_CHANNEL: "https://whatsapp.com/channel/0029Vb7WRSS3mFYFu7NVq83s",
  APK_FILENAME: "ninja.esports.apk",
};

/* ============================================================
   APK DOWNLOAD
   ============================================================ */
function downloadAPK() {
  /* Check ban status before allowing download */
  if (isBanned()) {
    showBanMessage();
    return;
  }

  const link = document.createElement("a");
  link.href = CONFIG.APK_URL;
  link.download = CONFIG.APK_FILENAME;
  link.rel = "noopener noreferrer";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  /* Log download event (Firebase-ready hook) */
  logEvent("apk_download", { timestamp: new Date().toISOString() });
}

/* ============================================================
   BAN SYSTEM
   (Wire up to Firebase Realtime DB / Firestore as needed)
   ============================================================ */

/**
 * Returns true if the current device/user is banned.
 * Replace the body of this function with your Firebase lookup.
 *
 * Example with Firebase Realtime Database:
 *
 *   const uid = getDeviceUID();
 *   const snap = await firebase.database().ref(`bans/${uid}`).once("value");
 *   return snap.exists() && snap.val() === true;
 */
function isBanned() {
  /* ----- Firebase ban check placeholder ----- */
  // const uid = getDeviceUID();
  // const banned = await checkFirebaseBan(uid);   // async — adapt accordingly
  // return banned;

  /* Default: no ban */
  return false;
}

/**
 * Generates or retrieves a persistent device UID stored in localStorage.
 * Use this as the key in your Firebase ban document.
 */
function getDeviceUID() {
  let uid = localStorage.getItem("ne_device_uid");
  if (!uid) {
    uid = "uid_" + Date.now() + "_" + Math.random().toString(36).slice(2, 10);
    localStorage.setItem("ne_device_uid", uid);
  }
  return uid;
}

/**
 * Example Firebase ban check (async).
 * Uncomment and adapt once you add the Firebase SDK.
 *
 * async function checkFirebaseBan(uid) {
 *   try {
 *     const snap = await firebase.database().ref("bans/" + uid).once("value");
 *     return snap.exists() && snap.val() === true;
 *   } catch (e) {
 *     console.warn("Ban check failed:", e);
 *     return false;   // fail open — don't block users on network error
 *   }
 * }
 */

/** Shows a styled ban overlay message. */
function showBanMessage() {
  const existing = document.getElementById("ban-overlay");
  if (existing) return;

  const overlay = document.createElement("div");
  overlay.id = "ban-overlay";
  overlay.style.cssText = `
    position: fixed; inset: 0; z-index: 9999;
    background: rgba(0,0,0,0.92);
    display: flex; align-items: center; justify-content: center;
    padding: 24px;
  `;
  overlay.innerHTML = `
    <div style="
      max-width: 340px; width: 100%;
      background: #0A0A0A;
      border: 1px solid rgba(212,175,55,0.4);
      border-radius: 18px;
      padding: 32px 24px;
      text-align: center;
      box-shadow: 0 0 40px rgba(212,175,55,0.1);
      font-family: 'Montserrat', sans-serif;
    ">
      <div style="font-size:40px;margin-bottom:16px">🚫</div>
      <h2 style="
        font-size: 18px; font-weight: 900;
        background: linear-gradient(105deg,#9A7D20,#D4AF37,#F5D060,#D4AF37,#9A7D20);
        background-size:250% auto;
        -webkit-background-clip:text; -webkit-text-fill-color:transparent;
        background-clip:text;
        margin-bottom: 12px;
      ">Account Banned</h2>
      <p style="font-size:13px;line-height:1.6;color:rgba(232,213,163,0.65);margin-bottom:24px">
        Aapka account ban kar diya gaya hai. Kisi masle ke liye admin se rabta karein.
      </p>
      <button onclick="document.getElementById('ban-overlay').remove()" style="
        background: linear-gradient(135deg,#9A7D20,#D4AF37);
        color:#000; border:none; border-radius:10px;
        padding: 12px 28px;
        font-family:'Montserrat',sans-serif;
        font-size:13px; font-weight:800;
        letter-spacing:.08em; text-transform:uppercase;
        cursor:pointer;
      ">Dismiss</button>
    </div>
  `;
  document.body.appendChild(overlay);
}

/* ============================================================
   FIREBASE EVENT LOGGER
   (Replace with firebase.analytics().logEvent() once integrated)
   ============================================================ */
function logEvent(eventName, data = {}) {
  /* Firebase Analytics placeholder:
   *   firebase.analytics().logEvent(eventName, data);
   */
  console.log("[Ninja Esports Event]", eventName, data);
}

/* ============================================================
   UI ENHANCEMENTS — runs on DOM ready
   ============================================================ */
document.addEventListener("DOMContentLoaded", function () {

  /* Smooth scroll for any in-page anchor links */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  /* Log WhatsApp channel click */
  document.querySelectorAll(".btn-whatsapp").forEach(function (btn) {
    btn.addEventListener("click", function () {
      logEvent("whatsapp_channel_click", { timestamp: new Date().toISOString() });
    });
  });

  /* Scroll-reveal: fade-in sections as they enter viewport */
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  document.querySelectorAll(".card, .card-bright, .stats, .hero").forEach(function (el) {
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition = "opacity 0.55s ease, transform 0.55s ease";
    observer.observe(el);
  });

  /* Init: identify device (for future ban system use) */
  getDeviceUID();
});
