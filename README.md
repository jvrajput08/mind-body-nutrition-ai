# Mind & Body Nutrition AI 🧠🍏

> **"Your body and mood tell us what you should eat."**

**Mind & Body Nutrition AI** is a comprehensive Health-Tech SaaS prototype that analyzes physical symptoms and emotional states to detect metabolic and nutritional gaps. Using **Google Gemini API**, it provides deeply personalized dietary prescriptions, health tracking, and an interactive AI consulting experience.

---

## 🚀 Key Features (SaaS Prototype)

1. **Precision AI Health Scan**: Select from physical somatic markers (e.g., hair fall, fatigue) and neurological states (e.g., anxiety, brain fog). The Gemini engine maps these symptoms to specific nutritional deficiencies, explaining *why* they are happening.
2. **Biological Profiling**: Configure your Age, Gender, and Dietary Constraints (Vegan, Keto, Gluten-Free). The AI will strictly respect these parameters when building your meal plans!
3. **Health Score Dashboard**: The application calculates a `0-100` health score based on the severity of your reported symptoms. It plots your progress historically using a live **Recharts** graph.
4. **AI Weekly Reporting**: An intelligent summary engine analyzes your recent scan data to generate an automated "Weekly Health Progress Report".
5. **Conversational AI Assistant**: Jump into an interactive chat interface explicitly pre-loaded with context from your latest AI meal plan. Ask it to swap ingredients, explain specific macros, or tailor a snack to your exact needs.

---

## 🤖 The AI Architecture (Google Gemini)

The reasoning engine runs on **Gemini 2.5 Flash**, orchestrated by a Node.js/Express backend exposing three distinct endpoints:

- **`POST /api/analyze`**: A high-constraint JSON schema prompt. Forces the AI to return exact arrays mapping deficiencies to symptoms (`{ "nutrient": "...", "cause": "..." }`) and perfectly structured `{ breakfast, lunch, dinner }` UI cards.
- **`POST /api/chat`**: A contextual conversational route that is injected with the user's `Profile` object and their `latestMealPlan` string logic, acting as an expert assistant.
- **`POST /api/weekly-report`**: A summarization endpoint that ingests historical `localStorage` array data to generate synthesized weekly insights.

---

## 🛠 Tech Stack

**Frontend**
- **React.js & Vite**
- **React Router v6** (Multi-view SPA architecture)
- **Tailwind CSS v4** (Modern health-tech styling with soft gradients and glass-morphism panels)
- **Framer Motion** (AI "thinking" visualizers and staggered JSON data reveals)
- **Recharts** (Live plotting of Health Scores)

**Backend**
- **Node.js & Express 5.0**
- **@google/genai SDK**
- **Dotenv & CORS**

---

## 💻 Running Locally

### 1. Backend Setup
Navigate to the backend folder and install the Express dependencies:
```bash
cd backend
npm install
```
Create a `.env` file inside `/backend` and add your Gemini API Key:
```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```
Start the backend server (Runs on `http://localhost:8080`):
```bash
npm run dev
```

### 2. Frontend Setup
Open a new terminal, navigate to the frontend folder, and install dependencies:
```bash
cd frontend
npm install
```
Start the Vite development server (Proxies `/api` requests to the backend natively):
```bash
npm run dev
```

**Open your browser to `http://localhost:5173` to experience Mind & Body Nutrition AI.**

---

## ☁️ Google Cloud Run Deployment

This repository includes a multi-stage `Dockerfile` capable of building the React frontend and serving it statically through the Node.js backend. 

Deploy directly to Google Cloud Run by passing your Gemini API Key as an environment variable:
```bash
gcloud run deploy mind-body-nutrition-ai \
  --source . \
  --allow-unauthenticated \
  --region us-central1 \
  --set-env-vars="GEMINI_API_KEY=your_key_here"
```
