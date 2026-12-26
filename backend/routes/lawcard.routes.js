import express from "express";
import LawCard from "../models/LawCard.js";

const router = express.Router();

router.get("/:category", async (req, res) => {
  try {
    const cards = await LawCard.find({ category: req.params.category }).limit(
      100,
    );
    res.json({ success: true, data: cards });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch cards" });
  }
});

export default router;
