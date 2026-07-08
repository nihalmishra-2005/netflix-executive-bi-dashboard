# Quick Start

## Backend
cd backend
npm install
npm start          # runs on http://localhost:5000, in-memory demo mode (no MongoDB needed)

## Frontend (separate terminal)
cd frontend
npm install
npm run dev         # runs on http://localhost:5173

Open http://localhost:5173 — the dashboard is fully functional against the real
8,807-title Netflix dataset (data-processing/processed/netflix_processed.json).

## To use real MongoDB instead of the in-memory demo store:
1. Get a free MongoDB Atlas cluster (https://www.mongodb.com/cloud/atlas)
2. In backend/.env, set MONGODB_URI and DATA_SOURCE=mongo (or "auto")
3. cd backend && npm run seed    # loads the dataset into MongoDB
4. npm start
