import express from "express";
import Case from "../models/Case.js";

const router = express.Router();

/*
  ============================
  GET ALL CASES
  ============================
*/
router.get("/", async (req, res) => {
  try {
    const cases = await Case.find().sort({ createdAt: -1 });
    res.json(cases);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch cases" });
  }
});

/*
  ============================
  FILTER BY DIFFICULTY
  ============================
*/
router.get("/difficulty/:level", async (req, res) => {
  try {
    const level = req.params.level.toLowerCase();
    const cases = await Case.find({ difficulty: level });
    res.json(cases);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch cases" });
  }
});

/*
  ============================
  FILTER BY DOMAIN
  ============================
*/
router.get("/domain/:name", async (req, res) => {
  try {
    const domain = req.params.name.toLowerCase();
    const cases = await Case.find({ domain });
    res.json(cases);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch cases" });
  }
});

/*
  ============================
  JUDGE EVALUATION (GAME CORE)
  ============================
  Expects:
  {
    caseId: string,
    userAnswer: string
  }
*/
router.post("/evaluate", async (req, res) => {
  try {
    const { caseId, userAnswer } = req.body;

    if (!caseId || !userAnswer) {
      return res.status(400).json({
        message: "caseId and userAnswer are required"
      });
    }

    const currentCase = await Case.findById(caseId);

    if (!currentCase) {
      return res.status(404).json({ message: "Case not found" });
    }

    // Only criminal cases for now
    if (currentCase.domain !== "criminal") {
      return res.status(400).json({
        message: "Judge evaluation only available for criminal cases"
      });
    }

    const evaluation = currentCase.judgeEvaluation;

    if (!evaluation || !evaluation.keyPoints) {
      return res.status(400).json({
        message: "Judge evaluation not defined for this case"
      });
    }

    const answer = userAnswer.toLowerCase();

    let score = 0;
    let missedPoints = [];
    let redFlagHits = [];

    evaluation.keyPoints.forEach(point => {
      const keyword = point.split(" ")[0].toLowerCase();
      if (answer.includes(keyword)) {
        score++;
      } else {
        missedPoints.push(point);
      }
    });

    evaluation.redFlags.forEach(flag => {
      const keyword = flag.split(" ")[0].toLowerCase();
      if (answer.includes(keyword)) {
        redFlagHits.push(flag);
      }
    });

    const verdict =
      score >= Math.ceil(evaluation.keyPoints.length / 2)
        ? "Accepted"
        : "Rejected";

    res.json({
      verdict,
      score,
      totalPoints: evaluation.keyPoints.length,
      missedPoints,
      redFlagHits,
      judgeComment:
        verdict === "Accepted"
          ? "The defence raises reasonable doubt and weakens the prosecution’s case."
          : "The argument fails to address key legal requirements.",
      modelAnswer: evaluation.modelAnswer || null
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Judge evaluation failed" });
  }
});


router.get("/:id", async (req, res) => {
  try {
    const c = await Case.findById(req.params.id);
    if (!c) return res.status(404).json({ message: "Case not found" });
    res.json(c);
  } catch (err) {
    res.status(400).json({ message: "Invalid ID" });
  }
});

export default router;
