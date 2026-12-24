# X Clone — IITG Coding Club Software Dev Task (Stages 1–3)

A full-stack text-based X (Twitter) light-theme clone built with React + Vite, Node.js, Express, and MongoDB + Mongoose, including auth, onboarding, secondary views, and an idempotent seed script.

## Tech Stack
- **Frontend:** React, Vite, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas + Mongoose

## Project Structure
- `Task/` — React + Vite frontend
- `server/` — Express API, Mongoose models, and `seed.js`

## Environment Setup
1. Copy `.env.example` to `server/.env` (and set your own values; never commit `.env`).
2. Fill in `MONGO_URI` and `PORT`.

## Install & Run

### Backend
bash `
cd server
npm install
npm run seed
npm run dev `

### Frontend
bash ` 
cd Task
npm install
npm run dev `



