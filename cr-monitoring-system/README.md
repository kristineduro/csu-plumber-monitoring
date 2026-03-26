# 🚻 CR Monitoring System — Caraga State University

## Quick Start

```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173

---

## ⚠️ Firebase Setup (Required)

1. Go to https://console.firebase.google.com
2. Create a project → Enable **Authentication > Email/Password**
3. Create **Firestore Database** (start in test mode)
4. Go to **Project Settings → General → Your Apps → Web**
5. Copy your config into `src/firebase.js`:

```js
const firebaseConfig = {
  apiKey:            "...",
  authDomain:        "....firebaseapp.com",
  projectId:         "...",
  storageBucket:     "....appspot.com",
  messagingSenderId: "...",
  appId:             "...",
}
```

---

## Images (from your existing project)

Copy these from your existing `csu-final/frontend/public/` folder:
- `logo.png`       → shows in sidebar + login page
- `background.png` → header banner image
- `header.png`     → (optional)

---

## Project Structure

```
frontend/
├── public/
│   ├── logo.png          ← copy from your existing project
│   └── background.png    ← copy from your existing project
├── src/
│   ├── assets/main.css   ← CSU green theme
│   ├── components/
│   │   ├── LoginView.vue
│   │   ├── RegisterView.vue
│   │   └── DashboardView.vue
│   ├── App.vue
│   ├── firebase.js       ← ⚠️ Add your config here
│   ├── router.js
│   └── main.js
├── index.html
├── package.json
└── vite.config.js
```

---

## Firestore Security Rules (production)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /cr_records/{doc} { allow read, write: if request.auth != null; }
    match /cr_logs/{doc}    { allow read, write: if request.auth != null; }
    match /users/{uid}      { allow read, write: if request.auth.uid == uid; }
  }
}
```
