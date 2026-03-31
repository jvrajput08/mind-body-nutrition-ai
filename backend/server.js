/**
 * @file server.js
 * @description Express server for Mind & Body Nutrition AI. 
 * Orchestrates Google Gemini AI reasoning for nutritional analysis and chat.
 */

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { GoogleGenAI } = require('@google/genai');
const path = require('path');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static frontend files from 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Initialize Google Gemini AI SDK
// Authentication happens via the GEMINI_API_KEY environment variable.
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

/**
 * @route POST /api/analyze
 * @description Performs deep nutritional analysis using Gemini 2.5 Flash.
 * @param {Array} symptoms - List of somatic symptoms.
 * @param {Array} mood - List of mental states.
 * @param {Object} profile - User's biological baseline (age, diet, etc).
 */
app.post('/api/analyze', async (req, res) => {
  try {
    const { symptoms = [], mood = [], profile = {} } = req.body;
    
    // Security: Validate inputs are arrays to prevent prototype pollution or invalid mapping
    if (!Array.isArray(symptoms) || !Array.isArray(mood)) {
      return res.status(400).json({ error: 'Invalid data format.' });
    }

    if (!symptoms.length && !mood.length) {
      return res.status(400).json({ error: 'At least one symptom or mood is required for analysis.' });
    }

    // High-precision prompt for Gemini
    const prompt = `
Context: Expert Functional Nutrition Consultant.
User: ${profile.age || 'Unknown'}yo ${profile.gender || 'Person'}, Diet: ${profile.diet || 'Standard'}.
Inputs: Symptoms (${symptoms.join(', ')}), Mood (${mood.join(', ')}).

Task: Analyze metabolic links between symptoms/mood and identify likely nutritional deficiencies.
Constraints: Strictly follow the User's Diet Preference in todos.
Output: Valid JSON matching this schema:
{
  "healthExplanation": "2-sentence empathetic clinical summary.",
  "possibleDeficiencies": [{ "nutrient": "string", "cause": "string" }],
  "recommendedFoods": [{ "food": "string", "benefit": "string", "portion": "string" }],
  "mealPlan": { "breakfast": "string", "lunch": "string", "dinner": "string" }
}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: "application/json" }
    });

    const result = JSON.parse(response.response.text());
    res.json(result);
  } catch (error) {
    console.error('Gemini Analysis Error:', error);
    res.status(500).json({ error: 'The AI engine encountered an error. Please try again in a few moments.' });
  }
});

/**
 * @route POST /api/weekly-report
 * @description Aggregates historical scan data into a synthesized progress report.
 */
app.post('/api/weekly-report', async (req, res) => {
  try {
    const { history = [], profile = {} } = req.body;
    if (!history.length) return res.json({ report: "Generate at least one health scan to unlock your weekly report." });

    const summaryData = history.slice(-5).map(h => 
      `[${h.shortDate}: Score ${h.score}, Signs: ${h.symptoms.join(',')}]`
    ).join(' | ');

    const prompt = `Summarize this user's nutrition progress. Profile: ${profile.diet}. History: ${summaryData}. Provide 3 short sentences of insight and one dietary tip. Keep it encouraging and scientific.`;

    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: [{ role: 'user', parts: [{ text: prompt }] }]
    });

    res.json({ report: response.response.text() });
  } catch (error) {
    console.error('Weekly Report Error:', error);
    res.status(500).json({ error: 'Failed to generate summary.' });
  }
});

/**
 * @route POST /api/chat
 * @description Provides contextual, empathetic follow-up advice for meal plans.
 */
app.post('/api/chat', async (req, res) => {
  try {
    const { message, profile = {}, currentPlanContext = "" } = req.body;
    
    if (!message) return res.status(400).json({ error: 'Message is required.' });

    const prompt = `
System: You are the Mind & Body AI assistant.
User Profile: Age ${profile.age || 'N/A'}, Diet ${profile.diet || 'N/A'}.
Active Context: Current Meal Plan: ${currentPlanContext}.
User Question: "${message}"

Response: Empathetic, expert, and practical. Keep it under 100 words.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: [{ role: 'user', parts: [{ text: prompt }] }]
    });

    res.json({ reply: response.response.text() });
  } catch (error) {
    console.error('Chat AI Error:', error);
    res.status(500).json({ error: 'Interactive assistant is currently offline. Please try again soon.' });
  }
});

/**
 * SPA Fallback
 * Ensures that deep-linked React routes (like /chat or /profile) load correctly on refresh.
 */
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`[Nutrition AI] Server operational on port ${PORT}`);
});
