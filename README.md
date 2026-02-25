❤️ Heart Disease Risk Predictor

A full-stack, production-ready web application that predicts cardiovascular disease risk using machine learning, provides explainable AI insights, and recommends nearby cardiologists.

🏗️ Architecture
┌─────────────────┐      ┌──────────────────────┐      ┌─────────────────┐
│    Frontend     │ ───▶ │       Backend        │ ───▶ │    ML Service   │
│  React + Vite   │      │  Spring Boot (Java)  │      │ FastAPI (Python)│
│     :5173       │      │        :8080         │      │      :8000      │
└─────────────────┘      └──────────────────────┘      └─────────────────┘
                                  │
                          Firebase Auth + Firestore

📁 Project Structure
Heart Disease 2.0/
├── frontend/      # React + Vite + TypeScript UI
├── backend/       # Spring Boot REST API + Firebase Auth
└── ml-service/    # FastAPI prediction microservice + ML model

⚙️ Prerequisites
| Tool    | Version Required  |
| ------- | ----------------- |
| Node.js | 20.19+ or 22.12+  |
| Java    | 17+               |
| Python  | 3.9+              |
| Maven   | Included via mvnw |

🚀 Getting Started
1️⃣ Start ML Service (FastAPI)
cd ml-service
python -m venv venv

# Windows
venv\Scripts\activate

# Mac/Linux
source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000

2️⃣ Start Backend (Spring Boot)
⚠️ Required: Place your Firebase service account JSON inside:
backend/src/main/resources/
File example:
heart-disease2-0-firebase-adminsdk-xxxxx.json
Get it from:
Firebase Console → Project Settings → Service Accounts → Generate new private key

Run backend:
cd backend

# Windows
.\mvnw spring-boot:run

# Mac/Linux
./mvnw spring-boot:run

3️⃣ Start Frontend (React + Vite)
cd frontend
npm install
npm run dev

Open in browser:
http://localhost:5173

🔑 Environment Variables
frontend/.env.local
Add:
VITE_API_BASE_URL=http://localhost:8080
⚠️ .env.local is gitignored and must be created manually after cloning

✨ Features

🔐 Firebase Authentication (Secure phone login)

🤖 ML Risk Prediction (Probability score output)

📊 SHAP Explainability (Feature importance visualization)

🩺 City-Based Cardiologist Recommendations

📱 Fully Responsive Design

⚡ Real-Time Loading with Health Tips Animation

🛠️ Tech Stack

| Layer      | Technology                                              |
| ---------- | ------------------------------------------------------- |
| Frontend   | React 18, TypeScript, Vite, Tailwind CSS, Framer Motion |
| Backend    | Spring Boot 3, Java 17, Firebase Admin SDK              |
| ML Service | Python, FastAPI, scikit-learn, SHAP, PyTorch            |
| Auth & DB  | Firebase Authentication, Firestore                      |

