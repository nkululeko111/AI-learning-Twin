# AI Learning Twin

AI Learning Twin is a full-stack starter project for a personalized K-12 learning intelligence model.

## Overview

- Backend: Node.js + Express REST API
- Frontend: React + Vite
- Data: in-memory mock learner profiles and learning history
- AI layer: modular mock insights ready for future LLM integration

## Backend endpoints

- `POST /learner` → create learner profile
- `GET /learner/:id` → fetch learner profile
- `POST /learner/:id/event` → add learning event
- `GET /learner/:id/insights` → return AI-generated learning insights (mocked)

## Run locally

1. Install backend dependencies:

```bash
cd backend
npm install
npm start
```

2. Install frontend dependencies and start the app:

```bash
cd ../frontend
npm install
npm run dev
```

3. Open the frontend at `http://localhost:5173` and use the sample learner ID `sample-learner-001`.

## Notes

- The backend uses a modular service/controller architecture.
- The AI insights are mocked in `backend/utils/aiInsights.js` and can be replaced with a real LLM integration later.
- The frontend is structured with pages, reusable components, and a clean API layer.
