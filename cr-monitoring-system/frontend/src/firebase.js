// =====================================================
// firebase.js — Plumber Monitoring System (CSU)
// =====================================================
import { initializeApp } from 'firebase/app'
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  sendEmailVerification,
  onAuthStateChanged,
} from 'firebase/auth'
import {
  getDatabase,
  ref,
  set,
  get,
  push,
  query,
  orderByChild,
  limitToLast,
} from 'firebase/database'

// ─── PASTE YOUR FIREBASE CONFIG HERE ─────────────────
const firebaseConfig = {
  apiKey:            "AIzaSyAOv6YlzaB-cqYoNmf_QrtiyBD-pjy5GPU",
  authDomain:        "cr-monitoring-system.firebaseapp.com",
  databaseURL:       "https://cr-monitoring-system-default-rtdb.firebaseio.com",
  projectId:         "cr-monitoring-system",
  storageBucket:     "cr-monitoring-system.firebasestorage.app",
  messagingSenderId: "118112594623",
  appId:             "1:118112594623:web:88e6ab5a5fb3e125c3740a"
}
// ─────────────────────────────────────────────────────

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db   = getDatabase(app)

// ─── AUTH ─────────────────────────────────────────────
// Register: default role = 'user', first user becomes 'admin'
export async function registerUser(name, email, password, role = 'user') {
  const cred = await createUserWithEmailAndPassword(auth, email, password)
  await updateProfile(cred.user, { displayName: name })
  await sendEmailVerification(cred.user)
  await set(ref(db, `users/${cred.user.uid}`), {
    name, email,
    createdAt: Date.now(),
    role,            // 'admin' or 'user'
    emailVerified: false,
  })
  return cred.user
}

export async function loginUser(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password)
  return cred.user
}

export async function logoutUser() {
  await signOut(auth)
}

export function onAuthChange(cb) {
  return onAuthStateChanged(auth, cb)
}

// Get user role from DB
export async function getUserRole(uid) {
  const snap = await get(ref(db, `users/${uid}/role`))
  return snap.exists() ? snap.val() : 'user'
}

// Admin can update a user's role
export async function setUserRole(uid, role) {
  await set(ref(db, `users/${uid}/role`), role)
}

export async function loadRecord(buildingId, floor) {
  const key = `${buildingId}__${floor.replace(/\s+/g, '_')}`
  const snap = await get(ref(db, `cr_records/${key}`))
  return snap.exists() ? snap.val() : null
}

export async function loadLogs(n = 20) {
  const logsQuery = query(ref(db, 'cr_logs'), orderByChild('timestamp'), limitToLast(n))
  const snap = await get(logsQuery)
  if (!snap.exists()) return []
  const entries = []
  snap.forEach(child => entries.push({ id: child.key, ...child.val() }))
  return entries.reverse()
}