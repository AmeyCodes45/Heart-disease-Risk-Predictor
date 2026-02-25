# ❤️ Heart Disease Risk Predictor

A full-stack, production-ready web application that predicts
cardiovascular disease risk using Machine Learning, provides Explainable
AI insights, and recommends nearby cardiologists.

------------------------------------------------------------------------

## 🏗️ Architecture

    ┌───────────────┐        ┌────────────────────┐        ┌───────────────┐
    │   Frontend    │ -----> │      Backend       │ -----> │  ML Service   │
    │ React + Vite  │        │ Spring Boot (Java) │        │ FastAPI       │
    │   :5173       │        │      :8080         │        │    :8000      │
    └───────────────┘        └────────────────────┘        └───────────────┘
                                   │
                                   ▼
                        Firebase Auth + Firestore

------------------------------------------------------------------------

## 📁 Project Structure

    Heart-Disease-Risk-Predictor/
    ├── frontend/      # React + Vite + TypeScript UI
    ├── backend/       # Spring Boot REST API + Firebase Auth
    └── ml-service/    # FastAPI prediction microservice + ML model

------------------------------------------------------------------------

## ⚙️ Prerequisites

  Tool      Version Required
  --------- -------------------
  Node.js   20.19+ or 22.12+
  Java      17+
  Python    3.9+
  Maven     Included via mvnw

------------------------------------------------------------------------

## 🚀 Getting Started

### 1️⃣ Start ML Service (FastAPI)

``` bash
cd ml-service
python -m venv venv

# Windows
venv\Scripts\activate

# Mac/Linux
source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000
```

------------------------------------------------------------------------

### 2️⃣ Start Backend (Spring Boot)

Place your Firebase service account JSON inside:

backend/src/main/resources/

Get it from: Firebase Console → Project Settings → Service Accounts →
Generate new private key

Run backend:

``` bash
cd backend

# Windows
.\mvnw spring-boot:run

# Mac/Linux
./mvnw spring-boot:run
```

------------------------------------------------------------------------

### 3️⃣ Start Frontend (React + Vite)

``` bash
cd frontend
npm install
npm run dev
```

Open in browser: http://localhost:5173

------------------------------------------------------------------------

## 🔑 Environment Variables

Create file:

frontend/.env.local

Add:

VITE_API_BASE_URL=http://localhost:8080

------------------------------------------------------------------------

## ✨ Features

-   🔐 Firebase Authentication (Secure phone login)
-   🤖 ML Risk Prediction with probability score
-   📊 SHAP Explainability (Feature importance chart)
-   🩺 City-based cardiologist recommendations
-   📱 Responsive design (Mobile + Desktop)
-   ⚡ Real-time loading with health tips

------------------------------------------------------------------------

## 🛠️ Tech Stack

  Layer        Technology
  ------------ ---------------------------------------------------------
  Frontend     React 18, TypeScript, Vite, Tailwind CSS, Framer Motion
  Backend      Spring Boot 3, Java 17, Firebase Admin SDK
  ML Service   Python, FastAPI, scikit-learn, SHAP, PyTorch
  Auth & DB    Firebase Authentication, Firestore

------------------------------------------------------------------------

## ⚠️ Important Notes

-   Never commit Firebase service account JSON files.
-   Never commit trained model (\*.pkl) files.
-   Start services in order:
    1.  ML Service
    2.  Backend
    3.  Frontend

------------------------------------------------------------------------

## 📄 License

MIT License --- free to use and modify.
