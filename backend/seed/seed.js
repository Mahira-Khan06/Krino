import "dotenv/config";
import mongoose from "mongoose";
import Case from "../models/Case.js";
import LawCard from "../models/LawCard.js";
import cases from "./data/cases.js";
import lawCards from "./data/lawCards.js";

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log(" MongoDB connected");

  await Case.deleteMany({});
  console.log(" Cleared existing cases");
  await Case.insertMany(cases);
  console.log(` Seeded ${cases.length} cases`);

  await LawCard.deleteMany({});
  console.log("Cleared existing law cards");
  await LawCard.insertMany(lawCards);
  console.log(` Seeded ${lawCards.length} law cards`);

  await mongoose.disconnect();
  console.log(" Done");
  process.exit(0);
}

seed().catch((err) => {
  console.error(" Seed failed:", err);
  process.exit(1);
});
