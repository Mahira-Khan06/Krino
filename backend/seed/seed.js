import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import Case from "../models/Case.js";
import LawCard from "../models/LawCard.js";
import cases from "./data/cases.js";
import cards from "./data/lawCards.js";
try {
  await connectDB();
  for (const c of cases) {
    const found = await Case.findOne({ title: c.title });
    if (!found) await Case.create(c);
    else if (
      [cases[3], cases[4]].includes(c) &&
      found.evidence.length <= 1 &&
      process.argv.includes("--complete-stubs")
    ) {
      await Case.updateOne(
        { _id: found._id },
        {
          $set: {
            evidence: c.evidence,
            witnesses: c.witnesses,
            judgeEvaluation: c.judgeEvaluation,
          },
        },
        { runValidators: true },
      );
    }
  }
  for (const c of cards) {
    const { category, actName, sectionOrArticle } = c;
    await LawCard.updateOne(
      { category, actName, sectionOrArticle },
      { $setOnInsert: c },
      { upsert: true, runValidators: true },
    );
  }
  console.log("Seed complete");
} catch {
  console.error(
    "Seed failed. Review database configuration and record validation.",
  );
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
