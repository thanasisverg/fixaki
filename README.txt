FIXAKI - COMPLETE DELIVERY PACKAGE
---------------------------------
This package contains a full-stack scaffold for the Fixaki platform:
- backend/ : Node.js + Express + MongoDB (ESM modules)
- frontend/: React app (simple scaffold)

Quickstart (backend):
  cd backend
  npm install
  create .env with:
    MONGO_URL=<your_mongo_uri>
    JWT_SECRET=<your_jwt_secret>
  npm start
Quickstart (frontend):
  cd frontend
  npm install
  npm start
Notes:
  - Backend default port: 4000
  - Frontend assumes backend at http://localhost:4000
  - For production deploy use MongoDB Atlas, Render/Heroku for backend and Vercel/Netlify for frontend.
