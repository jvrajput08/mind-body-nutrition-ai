const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { GoogleGenAI } = require('@google/genai');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// 1. Core Analysis Endpoint
app.post('/api/analyze', async (req, res) => {
  try {
    const { symptoms = [], mood = [], profile = {} } = req.body;
    
    if (!symptoms.length && !mood.length) {
      return res.status(400).json({ error: 'Symptoms or mood are required' });
    }

    const prompt = `
User Profile: Age: ${profile.age || 'Unknown'}, Gender: ${profile.gender || 'Unknown'}, Diet Preference: ${profile.diet || 'None'}
User symptoms: ${symptoms.join(', ') || 'None'}
User mood: ${mood.join(', ') || 'None'}

Act as an expert functional nutrition AI consultant.
Based on the profile constraints (especially Diet Preference), predict possible nutritional deficiencies driving these symptoms and moods. 
Suggest healing foods with their portions, and provide a structured daily meal plan.
Return ONLY a valid JSON object matching this exact schema:
{
  "healthExplanation": "A 2-3 sentence empathetic summary explaining the biological connection between their mood, symptoms, and potential dietary gaps.",
  "possibleDeficiencies": [
    { "nutrient": "Name of vitamin/mineral", "cause": "Why this causes their specific symptoms" }
  ],
  "recommendedFoods": [
    { "food": "Name of food", "benefit": "Specific benefit for their symptoms", "portion": "Suggested daily portion" }
  ],
  "mealPlan": {
    "breakfast": "Detailed breakfast string",
    "lunch": "Detailed lunch string",
    "dinner": "Detailed dinner string"
  }
}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });

    res.json(JSON.parse(response.text));
  } catch (error) {
    console.error('Error analyzing via Gemini:', error);
    res.status(500).json({ error: 'Failed to analyze data.' });
  }
});

// 2. Weekly Health Report Endpoint
app.post('/api/weekly-report', async (req, res) => {
  try {
    const { history, profile } = req.body;
    if (!history || history.length === 0) return res.json({ report: "Not enough data for a weekly summary yet." });

    const summaryData = history.slice(-5).map(h => `Date: ${h.shortDate}, Score: ${h.score}, Symptoms: ${h.symptoms.join(',')}, Mood: ${h.mood.join(',')}`).join('\\n');

    const prompt = `
User Profile: ${JSON.stringify(profile)}
Recent scan history:
${summaryData}

Act as an expert nutritionist. Write a single-paragraph (about 4 sentences) Weekly Health Report summarizing their progress or recurring issues, and provide one overarching dietary tip. Format it clearly using plain text with maybe a line break.
`;
    // Text response
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt
    });

    res.json({ report: response.text });
  } catch (error) {
    console.error('Weekly report error:', error);
    res.status(500).json({ error: 'Failed to generate report.' });
  }
});

// 3. Chat Assistant Endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message, profile, currentPlanContext } = req.body;
    
    const prompt = `
You are Mind & Body Nutrition AI, an empathetic, expert nutrition assistant.
User Profile: Age ${profile.age}, Diet ${profile.diet}.
Context: The user recently got a meal plan recommending: ${currentPlanContext || 'None'}.

The user asks: "${message}"

Answer clearly, concisely, and practically.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt
    });

    res.json({ reply: response.text });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Failed to communicate with AI chat.' });
  }
});

// Fallback to React index
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
