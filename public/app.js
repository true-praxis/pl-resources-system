import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

import { renderShell } from "./components/shell.js";
import { renderWelcomePage, initWelcomePage } from "./pages/welcome.js";
import { renderAdminPage, initAdminPage } from "./pages/admin.js";

import {
  isUserAllowed,
  saveUserLogin
} from "./services/accessService.js";

import {
  getStorage
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyCEASGKckAFQr11fZgE0MenTA1b92LBpRY",
  authDomain: "ocs-pl-system.firebaseapp.com",
  projectId: "ocs-pl-system",
  storageBucket: "ocs-pl-system.firebasestorage.app",
  messagingSenderId: "688151263506",
  appId: "1:688151263506:web:e58a71283bb074b5e65bcb",
  measurementId: "G-SPE626EBPE"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

let currentUser = null;
let authMessage = "";

onAuthStateChanged(auth, async (user) => {
  authMessage = "";

  if (!user) {
    currentUser = null;
    renderApp();
    return;
  }

  try {
    const allowed = await isUserAllowed(db, user.email);

    if (!allowed) {
      authMessage = `
        <div class="alert alert-danger">
          Access denied. Your Google account <strong>${user.email}</strong>
          is not approved to use this application.
        </div>
      `;

      currentUser = null;
      await signOut(auth);
      renderApp();
      return;
    }

    currentUser = user;
    await saveUserLogin(db, user);

  } catch (err) {
    console.error(err);

    authMessage = `
      <div class="alert alert-danger">
        There was a problem verifying your access. Please contact an administrator.
      </div>
    `;

    currentUser = null;
  }

  renderApp();
});

window.addEventListener("hashchange", renderApp);

function getPageName() {
  return window.location.hash.replace("#", "") || "welcome";
}

function renderApp() {
  const pageName = getPageName();

  let content = "";

  if (pageName === "welcome") {
    content = renderWelcomePage();
  } else if (pageName === "admin") {
    content = renderAdminPage(currentUser);
  } else {
    content = `<div class="alert alert-warning">Page not built yet: ${pageName}</div>`;
  }

  document.getElementById("app").innerHTML = renderShell({
    pageName,
    userEmail: currentUser?.email || "",
    content: authMessage + content
  });

  attachAuthButtons();

  if (pageName === "admin") {
    initAdminPage(db, currentUser, storage);
  }

  if (pageName === "welcome") {
    initWelcomePage(db);
  }
}

function attachAuthButtons() {
  const loginBtn = document.getElementById("loginBtn");
  const logoutBtn = document.getElementById("logoutBtn");

  if (loginBtn) {
    loginBtn.addEventListener("click", async () => {
      try {
        authMessage = "";
        const provider = new GoogleAuthProvider();
        await signInWithPopup(auth, provider);
      } catch (err) {
        console.error(err);

        authMessage = `
          <div class="alert alert-danger">
            Sign-in failed. Please try again.
          </div>
        `;

        renderApp();
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      authMessage = "";
      await signOut(auth);
    });
  }
}