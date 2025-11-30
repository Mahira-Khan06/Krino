import express from "express";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const router = express.Router();
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// ==========================
// 1. Witness Simulator
// ==========================
router.post("/witness", async (req, res) => {
  try {
    const { question, caseData } = req.body;

    const prompt = `
You are a witness inside an ongoing fictional legal case. 
Your behavior rules:
- You may lie sometimes.
- You may dodge questions.
- You may reveal partial truths.
- You speak in a natural conversational tone.
- Stay consistent with the case facts.

CASE DETAILS:
${JSON.stringify(caseData, null, 2)}

User asks: "${question}"

Respond as the witness. Keep it under 3 sentences.
    `;

    const completion = await client.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [{ role: "user", content: prompt }]
    });

    res.json({ reply: completion.choices[0].message.content });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ==========================
// 2. Socratic Questioning Coach
// ==========================
router.post("/socratic", async (req, res) => {
  try {
    const { userStatement } = req.body;

    const prompt = `
You are a Socratic legal tutor. 
Your job: challenge the student's assumptions, ask probing questions, and reveal gaps in reasoning.
You never give answers — only questions.

Student said: "${userStatement}"

Now respond with ONE Socratic-style question.
    `;

    const completion = await client.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [{ role: "user", content: prompt }]
    });

    res.json({ reply: completion.choices[0].message.content });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ==========================
// 3. Legal Reasoning Assistant
// ==========================
router.post("/legal", async (req, res) => {
  try {
    const { text, caseData } = req.body;

    const prompt = `
You are a legal reasoning engine.
Your job: evaluate the user's analysis in terms of:
- relevance of evidence
- logic strength
- timeline consistency
- legal principle accuracy

CASE:
${JSON.stringify(caseData, null, 2)}

User wrote: "${text}"

Give a 3-sentence professional evaluation.
    `;

    const completion = await client.chat.completions.create({
      model: "gpt-4.1",
      messages: [{ role: "user", content: prompt }]
    });

    res.json({ reply: completion.choices[0].message.content });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default router;
