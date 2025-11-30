import express from "express";
import OpenAI from "openai";

const router = express.Router();
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

router.post("/analyze-evidence", async (req, res) => {
  const { evidenceText, caseContext } = req.body;

  if (!evidenceText) {
    return res.status(400).json({ message: "Missing evidence text" });
  }

  try {
    const response = await client.chat.completions.create({
      model: "gpt-4.1",
      messages: [
        {
          role: "system",
          content:
            "You are a forensic legal reasoning assistant. Provide structured, concise, court-style analysis."
        },
        {
          role: "user",
          content: `Analyze the following evidence within the context of the case.

Case Details:
${JSON.stringify(caseContext, null, 2)}

Evidence:
${evidenceText}

Return the answer in strict JSON with:
{
  "summary": "...",
  "keyFacts": ["...", "..."],
  "contradictions": ["...", "..."],
  "legalWeight": 1-10,
  "followUps": ["...", "..."]
}`
        }
      ]
    });

    let content = response.choices[0].message.content;

    // Attempt to parse JSON response
    let parsed;
    try {
      parsed = JSON.parse(content);
    } catch (err) {
      // fallback if LLM adds explanation text
      parsed = { summary: content };
    }

    return res.json(parsed);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "AI Analysis failed", error: err });
  }
});

export default router;
