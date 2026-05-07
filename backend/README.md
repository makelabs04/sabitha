# CodePlay — Node.js App

React + Vite frontend served by an Express backend.

## Supported Languages
- **JavaScript** — runs via Node.js
- **PHP** — runs via PHP CLI
- **HTML** — live preview in browser
- **React** — live preview in browser

---

## Local Development

### 1. Start the backend
```bash
cd backend
npm install
npm run dev
# Runs at http://localhost:8000
```

### 2. Start the frontend (separate terminal)
```bash
cd frontend
npm install
npm run dev
# Runs at http://localhost:5173
```

Frontend proxies `/run` calls to backend automatically.

---

## Hostinger Deployment

### Step 1 — Build the frontend
```bash
cd frontend
npm install
npm run build
```
This creates a `frontend/dist/` folder.

### Step 2 — Copy dist into backend
```bash
cp -r frontend/dist backend/dist
```

### Step 3 — Upload the `backend/` folder to Hostinger
Upload everything inside `backend/` (including `dist/`) via:
- Git deployment, OR
- Hostinger File Manager

### Step 4 — Configure Hostinger Node.js app
In Hostinger hPanel → Node.js:
- **Node.js version**: 20.x or 22.x
- **Application root**: your backend folder
- **Startup file**: `server.js`
- **Run**: `npm install` in the terminal

### Step 5 — Done ✅
Your app runs on your Hostinger domain.
All routes serve the React frontend.
`/run` POST requests are handled by Express.

---

## Folder structure on Hostinger (after build)
```
backend/
  server.js          ← Entry point
  package.json
  routes/
    compiler.js
  services/
    executor.js
  dist/              ← Built React frontend (copied from frontend/dist)
    index.html
    assets/
```
