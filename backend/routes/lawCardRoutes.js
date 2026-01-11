import express from "express";
import LawCard from "../models/LawCard.js";

const router = express.Router();

/* ============================
   GET BY CATEGORY
============================ */
router.get("/:category", async (req, res) => {
  try {
    const cards = await LawCard.find({
      category: req.params.category
    }).sort({ actName: 1 });

    res.json(cards);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch law cards" });
  }
});

export default router;
