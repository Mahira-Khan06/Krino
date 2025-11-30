import express from "express";
import Case from "../models/Case.js";

const router = express.Router();

// GET ALL CASES
router.get("/", async (req, res) => {
  const cases = await Case.find().sort({ createdAt: -1 });
  res.json(cases);
});

// GET BY ID
router.get("/:id", async (req, res) => {
  try {
    const c = await Case.findById(req.params.id);
    if (!c) return res.status(404).json({ message: "Case not found" });
    res.json(c);
  } catch (err) {
    res.status(400).json({ message: "Invalid ID" });
  }
});

// FILTER BY DIFFICULTY
router.get("/difficulty/:level", async (req, res) => {
  const level = req.params.level.toLowerCase();
  const cases = await Case.find({ difficulty: level });
  res.json(cases);
});

// FILTER BY DOMAIN
router.get("/domain/:name", async (req, res) => {
  const domain = req.params.name.toLowerCase();
  const cases = await Case.find({ domain });
  res.json(cases);
});

export default router;
