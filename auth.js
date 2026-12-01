/* =========================================================
   MG Print – sign in / sign up (account.html only)
   Accounts are run by Firebase (free). Setup steps are in README.txt.
   ========================================================= */

// EDIT: paste the settings from Firebase console → Project settings → Your apps → Web app.
// Until apiKey is filled in, the account page shows "Accounts are coming soon".
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyA-FHCXYbuNo0MkA9QViliPho4jK5u_t8g",
  authDomain: "mg-print-236f0.firebaseapp.com",
  projectId: "mg-print-236f0",
  appId: "1:4766982869:web:a53a2fa32b9b416348b85c",
};

(function () {
  const show = (id, on) => { $(id).hidden = !on; };
  const msg = (text, ok) => { const m = $("auth-msg"); m.textContent = text || ""; m.classList.toggle("ok", !!ok); };
  const next = new URLSearchParams(location.search).get("next");

  if (!FIREBASE_CONFIG.apiKey || !window.firebase) { show("auth-setup", true); return; }
  firebase.initializeApp(FIREBASE_CONFIG);
  const auth = firebase.auth();
  auth.useDeviceLanguage();

  // Friendly words for Firebase's error codes
  const ERRORS = {
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/missing-password": "Please enter your password.",
    "auth/weak-password": "Password needs at least 6 characters.",
    "auth/email-already-in-use": "This email already has an account. Please sign in instead.",
    "auth/invalid-credential": "Email or password is wrong.",
    "auth/wrong-password": "Email or password is wrong.",
    "auth/user-not-found": "No account with this email. Please create one.",
    "auth/invalid-phone-number": "Please enter a valid 10-digit mobile number.",
    "auth/invalid-verification-code": "That OTP is wrong. Please check and try again.",
    "auth/code-expired": "That OTP has expired. Please send a new one.",
    "auth/too-many-requests": "Too many tries. Please wait a few minutes and try again.",
    "auth/popup-closed-by-user": "",
    "auth/cancelled-popup-request": "",
    "auth/operation-not-allowed": "This way of signing in isn't available yet. Please use Google or your mobile number.",
    "auth/network-request-failed": "No internet connection. Please try again.",
    "auth/unauthorized-domain": "Sign-in isn't allowed on this website address yet (add it in Firebase → Authentication → Settings → Authorized domains).",
  };
  const fail = (e) => {
    console.warn(e.code, e.message);
    msg(ERRORS[e.code] ?? `Something went wrong (${(e.code || "error").replace("auth/", "")}). Please try again.`);
  };

  /* ---- Sign in / Create account tabs ---- */
  let mode = "in";
  document.querySelectorAll(".auth-tabs button").forEach((b) => b.addEventListener("click", () => {
    mode = b.dataset.mode;
    document.querySelectorAll(".auth-tabs button").forEach((x) => { x.classList.toggle("active", x === b); x.setAttribute("aria-selected", x === b); });
    $("auth-title").textContent = mode === "up" ? "Create your account" : "Welcome back";
    $("auth-subtitle").textContent = mode === "up" ? "It takes a minute. Save your details once, order faster every time." : "Sign in to save your details and order faster.";
    document.querySelectorAll(".auth-name-row").forEach((r) => (r.hidden = mode !== "up"));
    $("email-submit").textContent = mode === "up" ? "Create account" : "Sign in";
    $("password").autocomplete = mode === "up" ? "new-password" : "current-password";
    $("forgot").hidden = mode === "up";
    msg("");
  }));

  /* ---- Mobile number / Email switch ---- */
  document.querySelectorAll(".auth-methods button").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll(".auth-methods button").forEach((x) => x.classList.toggle("active", x === b));
    const phone = b.dataset.method === "phone";
    show("phone-form", phone);
    show("otp-form", false);
    show("email-form", !phone);
    msg("");
  }));

  // A name typed while creating an account is saved once the account exists
  let pendingName = "";

  /* ---- Google ---- */
  $("auth-google").addEventListener("click", () => {
    msg("");
    auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(fail);
  });

  /* ---- Mobile number + OTP ---- */
  let verifier = null;
  let confirmation = null;
  $("phone-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const digits = $("phone-number").value.replace(/\D/g, "").slice(-10);
    if (digits.length !== 10) { msg("Please enter a valid 10-digit mobile number."); return; }
    pendingName = mode === "up" ? $("phone-name").value.trim() : "";
    const btn = $("phone-send");
    btn.disabled = true;
    btn.textContent = "Sending…";
    msg("");
    verifier = verifier || new firebase.auth.RecaptchaVerifier("recaptcha", { size: "invisible" });
    auth.signInWithPhoneNumber("+91" + digits, verifier)
      .then((c) => {
        confirmation = c;
        $("otp-sent").textContent = `We sent an OTP by SMS to +91 ${digits}.`;
        show("phone-form", false);
        show("otp-form", true);
        $("otp-code").value = "";
        $("otp-code").focus();
      })
      .catch((err) => {
        if (err.code === "auth/operation-not-allowed" || err.code === "auth/billing-not-enabled") msg("We can't send an OTP to this number right now. Please use “Continue with Google” instead.");
        else fail(err);
        // A used reCAPTCHA can't be reused: make a fresh one for the next try
        if (verifier) { verifier.clear(); verifier = null; $("recaptcha").innerHTML = ""; }
      })
      .finally(() => { btn.disabled = false; btn.textContent = "Send OTP"; });
  });
  $("otp-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const code = $("otp-code").value.replace(/\D/g, "");
    if (code.length !== 6) { msg("Please enter the 6-digit OTP."); return; }
    if (confirmation) confirmation.confirm(code).catch(fail);
  });
  $("otp-back").addEventListener("click", () => { show("otp-form", false); show("phone-form", true); msg(""); });

  /* ---- Email + password ---- */
  $("email-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("email").value.trim();
    const pass = $("password").value;
    msg("");
    if (mode === "up") {
      pendingName = $("email-name").value.trim();
      auth.createUserWithEmailAndPassword(email, pass).catch(fail);
    } else {
      auth.signInWithEmailAndPassword(email, pass).catch(fail);
    }
  });
  $("forgot").addEventListener("click", () => {
    const email = $("email").value.trim();
    if (!email) { msg("Type your email above, then tap “Forgot password?” again."); return; }
    auth.sendPasswordResetEmail(email)
      .then(() => msg("We've emailed you a link to set a new password.", true))
      .catch(fail);
  });

  /* ---- Signed in: delivery details ---- */
  const FIELDS = { name: "pf-name", phone: "pf-phone", address: "pf-address", city: "pf-city", pin: "pf-pin" };
  function fillProfile(user) {
    const p = getProfile();
    $("pf-name").value = p.name || user.displayName || "";
    $("pf-phone").value = p.phone || (user.phoneNumber || "").replace(/^\+91/, "");
    $("pf-address").value = p.address || "";
    $("pf-city").value = p.city || "";
    $("pf-pin").value = p.pin || "";
  }
  $("profile-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const p = {};
    Object.entries(FIELDS).forEach(([k, id]) => (p[k] = $(id).value.trim()));
    saveProfile(p);
    const user = auth.currentUser;
    if (user && p.name && p.name !== user.displayName) user.updateProfile({ displayName: p.name }).catch(() => {});
    rememberUser(user, p.name);
    $("hello").textContent = `Hi ${p.name.split(" ")[0] || "there"}`;
    $("profile-msg").textContent = "Saved ✓";
    setTimeout(() => ($("profile-msg").textContent = ""), 2500);
  });
  $("sign-out").addEventListener("click", () => auth.signOut());

  // Small note of who is signed in, so every page's header can say "Hi, Name"
  function rememberUser(user, name) {
    try {
      if (user) localStorage.setItem("cw-user", JSON.stringify({ name: name || user.displayName || "", id: user.email || user.phoneNumber || "" }));
      else localStorage.removeItem("cw-user");
    } catch (e) { /* storage blocked */ }
    setupAccountLink();
  }

  auth.onAuthStateChanged(async (user) => {
    if (user && pendingName && !user.displayName) {
      await user.updateProfile({ displayName: pendingName }).catch(() => {});
      pendingName = "";
    }
    rememberUser(user);
    if (user && next && /^[\w-]+\.html([?#].*)?$/.test(next)) { location.href = next; return; }
    show("auth-out", !user);
    show("auth-in", !!user);
    if (user) {
      const name = getProfile().name || user.displayName || "";
      $("hello").textContent = `Hi ${name.split(" ")[0] || "there"}`;
      $("signed-as").textContent = `Signed in with ${user.email || user.phoneNumber}`;
      fillProfile(user);
    }
    msg("");
  });
})();
