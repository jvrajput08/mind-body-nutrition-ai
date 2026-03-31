# Mind & Body Nutrition AI
Your body and mood tell us what you should eat. 

**Mind & Body Nutrition AI** is a smart AI health assistant that analyzes user-reported physical symptoms and mood to detect possible nutritional deficiencies, recommend healing foods, and suggest a simple daily meal plan. It is built for the **Food & Health vertical**.

## AI Decision Logic (Google Gemini)
The reasoning engine maps user input using the **Google Gemini API**. 
When a user selects combinations of physical symptoms (e.g., tiredness, hair fall) and emotional states (e.g., stressed, apathetic), the application cross-references these with known nutritional pathways. For instance, "tiredness + stress" often correlates with Vitamin B12 and Magnesium deficiencies.

The backend structures the prompt specifically so the AI generates typed JSON schemas, answering strictly with three data points strictly:
- `deficiencies`: A list of what is likely missing in their diet.
- `foods`: High-yield whole foods to replenish those deficiencies.
- `mealPlan`: A daily menu optimized.

## Architecture & Tech Stack
- **Frontend**: React, Vite, Tailwind CSS v4 (Modern UI: Soft greens/blues, responsive formatting)
- **Backend**: Node.js, Express, `@google/genai`
- **Deployment**: Google Cloud Run (Containerized via multi-stage Dockerfile)

## Running Locally

1. Setup the backend
   ```bash
   cd backend
   npm install
   ```

2. Add your Gemini API Key
   - Create a file named `.env` in the `backend/` folder.
   - Insert: `GEMINI_API_KEY=your-api-key-here`

3. Setup the frontend
   ```bash
   cd frontend
   npm install
   ```

4. Run the Dev Servers
   - In terminal 1 (Backend): `cd backend && npm run dev` (Runs on 8080)
   - In terminal 2 (Frontend): `cd frontend && npm run dev` (Runs on 5173 or similar, with Vite proxying if configured)

## Cloud Run Deployment Steps
This project uses a single Docker image (Multi-stage build) designed for Google Cloud Run on `PORT 8080`.

1. Authenticate with Google Cloud CLI:
   `gcloud auth login`
2. Set your Google Cloud Project:
   `gcloud config set project [YOUR_PROJECT_ID]`
3. Build and submit the Docker image:
   `gcloud builds submit --tag gcr.io/[YOUR_PROJECT_ID]/mind-body-nutrition-ai`
4. Deploy to Cloud Run:
   ```bash
   gcloud run deploy mind-body-nutrition-ai \
     --image gcr.io/[YOUR_PROJECT_ID]/mind-body-nutrition-ai \
     --platform managed \
     --region us-central1 \
     --allow-unauthenticated \
     --set-env-vars GEMINI_API_KEY="your-api-key-here"
   ```
