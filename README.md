# Modelize.ai — V1 (Frontend + Backend)

This package is a ready skeleton for the Modelize.ai project — an AI Fashion + Home Decor mockup generator.
It contains a React (Vite) frontend (Netlify-ready) and an Express backend (Railway/Render-ready) with templates for Replicate and Firebase integration.

## What's included
- `frontend/` — Vite + React app. Set `VITE_API_BASE` in `.env` or environment when deploying.
- `backend/` — Express server with routes:
  - `POST /api/generate` — call AI model (placeholder)
  - `POST /api/auth/verify` — verify firebase Id token
  - `GET /api/credits/:uid` and `POST /api/credits/use` — simple credits demo

## Quick local dev
### Backend
1. Copy `backend/.env.example` to `backend/.env` and add your keys.
2. Install deps:
   ```
   cd backend
   npm install
   ```
3. Start:
   ```
   npm start
   ```
### Frontend
1. In `frontend`, install deps:
   ```
   cd frontend
   npm install
   ```
2. Create `.env` with:
   ```
   VITE_API_BASE=http://localhost:3000
   ```
3. Start dev server:
   ```
   npm run dev
   ```

## Deploy
- Frontend: Deploy `frontend/` to Netlify (connect GitHub repo). Set environment variable `VITE_API_BASE` to your backend URL.
- Backend: Deploy `backend/` to Railway / Render / Cyclic. Add environment variables from `.env.example`.

## Next steps I can do for you (pick any)
1. Implement a working Replicate model call (I will modify `utils/replicateAPI.js` with exact request for chosen model).  
2. Add Firebase client-side auth (React + Firebase) and wire auth with backend.  
3. Deploy backend to Railway and frontend to Netlify and paste all environment variables / URLs.

---

Branding: `frontend/public/modelize-logo.png` contains the logo image generated earlier (if available).
