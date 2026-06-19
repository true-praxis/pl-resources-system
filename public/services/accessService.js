import {
  doc,
  getDoc,
  setDoc,
  collection,
  getDocs,
  query,
  orderBy,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const ACCESS_DOC_PATH = ["settings", "access"];

export async function getAccessSettings(db) {
  const ref = doc(db, ...ACCESS_DOC_PATH);
  const snap = await getDoc(ref);

  if (!snap.exists()) {
    return {
      whitelistedDomains: [],
      whitelistedExternalEmails: []
    };
  }

  const data = snap.data();

  return {
    whitelistedDomains: data.whitelistedDomains || [],
    whitelistedExternalEmails: data.whitelistedExternalEmails || []
  };
}

export async function saveAccessSettings(db, settings) {
  const cleanDomains = cleanList(settings.whitelistedDomains)
    .map(domain => domain.replace(/^@/, "").toLowerCase());

  const cleanExternalEmails = cleanList(settings.whitelistedExternalEmails)
    .map(email => email.toLowerCase());

  await setDoc(
    doc(db, ...ACCESS_DOC_PATH),
    {
      whitelistedDomains: cleanDomains,
      whitelistedExternalEmails: cleanExternalEmails,
      updatedAt: serverTimestamp()
    },
    { merge: true }
  );

  return {
    whitelistedDomains: cleanDomains,
    whitelistedExternalEmails: cleanExternalEmails
  };
}

export async function getSignedInUsers(db) {
  const usersRef = collection(db, "users");
  const usersQuery = query(usersRef, orderBy("lastLogin", "desc"));
  const snap = await getDocs(usersQuery);

  return snap.docs.map(docSnap => {
    const data = docSnap.data();

    return {
      id: docSnap.id,
      uid: data.uid || docSnap.id,
      email: data.email || "",
      displayName: data.displayName || "",
      firstName: data.firstName || getFirstName(data.displayName),
      lastName: data.lastName || getLastName(data.displayName),
      lastLogin: data.lastLogin || null,
      firstLogin: data.firstLogin || null,
      photoURL: data.photoURL || ""
    };
  });
}

export async function isUserAllowed(db, email) {
  const cleanEmail = String(email || "").trim().toLowerCase();

  if (!cleanEmail || !cleanEmail.includes("@")) {
    return false;
  }

  const settings = await getAccessSettings(db);
  const domain = cleanEmail.split("@")[1];

  const domains = settings.whitelistedDomains.map(d =>
    String(d).replace(/^@/, "").toLowerCase()
  );

  const externalEmails = settings.whitelistedExternalEmails.map(e =>
    String(e).toLowerCase()
  );

  return domains.includes(domain) || externalEmails.includes(cleanEmail);
}

export async function saveUserLogin(db, user) {
  if (!user) return;

  const nameParts = splitDisplayName(user.displayName);

  const userRef = doc(db, "users", user.uid);
  const existingSnap = await getDoc(userRef);

  const existingData = existingSnap.exists() ? existingSnap.data() : {};

  await setDoc(
    userRef,
    {
      uid: user.uid,
      displayName: user.displayName || "",
      firstName: existingData.firstName || nameParts.firstName,
      lastName: existingData.lastName || nameParts.lastName,
      email: String(user.email || "").toLowerCase(),
      photoURL: user.photoURL || "",
      firstLogin: existingData.firstLogin || serverTimestamp(),
      lastLogin: serverTimestamp()
    },
    { merge: true }
  );
}

function cleanList(items) {
  if (!Array.isArray(items)) return [];

  return [...new Set(
    items
      .map(item => String(item || "").trim())
      .filter(Boolean)
  )];
}

function splitDisplayName(displayName) {
  const parts = String(displayName || "").trim().split(/\s+/);

  return {
    firstName: parts[0] || "",
    lastName: parts.length > 1 ? parts.slice(1).join(" ") : ""
  };
}

function getFirstName(displayName) {
  return splitDisplayName(displayName).firstName;
}

function getLastName(displayName) {
  return splitDisplayName(displayName).lastName;
}