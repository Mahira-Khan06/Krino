import express from "express";
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// =======================
// POST: /api/ai/case-brief
// =======================
router.post("/case-brief", async (req, res) => {
  try {
    const { caseData } = req.body;

    const prompt = `
You are a legal analyst AI. Produce a structured case brief.

CASE TITLE: ${caseData.title}
DOMAIN: ${caseData.domain}
DESCRIPTION: ${caseData.description}

EVIDENCE:
${caseData.evidence.map((e) => `- ${e.type}: ${e.summary}`).join("\n")}

Your output must follow this EXACT JSON shape:

{
  "bullets": [],
  "irac": {
    "issue": "",
    "rule": "",
    "application": "",
    "conclusion": ""
  },
  "legalPrinciples": []
}
    `;

    const response = await client.chat.completions.create({
      model: "gpt-4.1",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.4,
    });

    const text = response.choices[0].message.content;
    const json = JSON.parse(text);

    res.json(json);
  } catch (err) {
    console.error("CaseBrief AI Error:", err);
    res.status(500).json({ error: "AI failed to generate case brief" });
  }
});

export default router;
