# KMP Pharmacy (Pharmacy Management System)

<p><a  href="https://github.com/kavindu-dilshan"><img  src="https://skillicons.dev/icons?i=mongo,express,react,nodejs,vite,redux,tailwind,vscode,github"  width=350></a></p>

This repository contains the source code for a Pharmacy Management System web application developed using the MERN (MongoDB, Express.js, React, Node.js) stack. The project utilizes Vite as the local development server.

<br>

<img src="https://firebasestorage.googleapis.com/v0/b/images-for-projects.appspot.com/o/KMP%20Pharmacy%2FKMP-Pharmacy-Home.png?alt=media&token=1c3d22ce-c6ac-437b-bf61-49a73fb645b6" alt="KMP-Pharmacy-Home">


## Table of Contents

- [Quick Start](#quick-start)
- [Installation](#installation)
- [Login Credentials](#login-credentials)
- [Project Structure](#project-structure)

<br>

## Quick Start

Run the entire project with one command from the project root:

```bash
npm run start:all
```

This starts both the backend (port 3000) and frontend (port 5173) concurrently.

| Service  | URL                     |
|----------|-------------------------|
| Frontend | http://localhost:5173   |
| Backend  | http://localhost:3000   |
| Database | MongoDB Atlas           |

<br>

## AI Features

| Feature | Where | How |
|---------|-------|-----|
| **Prescription OCR** | Create Prescription form | Upload a photo — AI pre-fills patient & medication fields |
| **Drug Interaction Check** | Create Prescription form | Auto-runs when 2+ medications are added; grounded in OpenFDA data |
| **Customer Chatbot** | Floating widget (customer pages) | SSE streaming; RAG over store policies, OTC info, FAQ |

> All AI outputs require pharmacist review before saving. Disclaimer banners are shown on every AI surface.

**AI Setup:**
```bash
# 1. Add your Gemini API key to server/.env
GEMINI_API_KEY=your_key_from_aistudio.google.com

# 2. Ingest the knowledge base (first time only)
npm run ingest-kb
```

<br>

## Installation

**1. Install dependencies:**

```bash
cd server && npm install && cd ../client && npm install && cd ..
```

**2. Configure environment — create `server/.env`** (see `server/.env.example`):

```env
MONGO=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/kmp-pharmacy?appName=Cluster0
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
NODE_ENV=development
GEMINI_API_KEY=your_gemini_api_key
AI_MODEL_TEXT=gemini-2.0-flash
AI_MODEL_VISION=gemini-2.0-flash
AI_EMBEDDING_MODEL=gemini-embedding-001
AI_RATE_LIMIT_PER_MIN=10
```

**3. Seed the database and ingest knowledge base (first time only):**

```bash
npm run seed
npm run ingest-kb
```

**4. Start the project:**

```bash
npm run start:all
```

## Limitations

- OpenFDA drug database is US-centric; Pakistani brand names (e.g. Panadol) may not resolve — generic names (paracetamol) work better.
- AI features are assistive only. Never auto-save AI output to patient records.
- OCR accuracy is ~75-85% on handwritten prescriptions — always review pre-filled fields.
- Gemini free tier has rate limits; for production use, enable billing on Google AI Studio.

<br>

## Login Credentials

| Role     | Email / ID                  | Password / NIC       |
|----------|-----------------------------|----------------------|
| Admin    | admin@pharmacy.com          | password123          |
| Customer | user@pharmacy.com           | password456          |
| Customer | customer2@pharmacy.com      | password789          |
| Employee | employee1@pharmacy.com      | NIC: 12345678901234  |
| Driver   | DRV001                      | driver123            |
| Driver   | DRV002                      | driver124            |

<br>

## Project Structure

The project structure is organized as follows:

- **client:** Frontend React application (Vite + Redux + Tailwind)
- **server:** Backend Express.js application (MongoDB Atlas + JWT auth)
