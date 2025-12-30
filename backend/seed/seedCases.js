import mongoose from "mongoose";
import dotenv from "dotenv";
import Case from "../models/Case.js";

dotenv.config();


const seedData = [
  // =========================
  // CRIMINAL — EASY
  // =========================
  {
    title: "The Missing Diary",
    domain: "criminal",
    difficulty: "easy",

    description: "A student's personal diary goes missing from a classroom.",
    facts: "The diary disappeared before an event. Only three students had access to the lockers.",

    tags: ["school", "theft"],

    evidence: [
      {
        type: "Hallway Camera",
        summary: "Footage shows a blurred figure near the lockers."
      },
      {
        type: "Locker Record",
        summary: "Only three lockers were opened that afternoon."
      }
    ],

    witnesses: [
      {
        name: "Sarah",
        role: "Friend",
        personality: "nervous",
        statement: "I saw someone near the locker, but I couldn't see their face."
      }
    ],

    judgeEvaluation: {
      keyPoints: [
        "burden of proof lies on accuser",
        "mere access does not establish guilt",
        "lack of direct identification"
      ],
      redFlags: [
        "assuming guilt from presence",
        "overreliance on unclear footage"
      ],
      modelAnswer:
        "The prosecution fails to prove guilt beyond reasonable doubt. Mere access to the locker and unclear camera footage do not establish culpability."
    }
  },

  // =========================
  // CORPORATE — MEDIUM (NOT USED IN GAME YET)
  // =========================
  {
    title: "The Vanishing Business Partner",
    domain: "corporate",
    difficulty: "medium",

    description: "A startup co-founder disappears days before funding approval.",
    facts: "Bank irregularities and sudden travel records raise suspicion.",

    tags: ["fraud", "startup"],

    evidence: [
      {
        type: "Bank Statement",
        summary: "Large fund transfer made one day before disappearance."
      }
    ],

    witnesses: [
      {
        name: "CEO",
        role: "Partner",
        personality: "assertive",
        statement: "We argued the night before he disappeared."
      }
    ]
  },

  // =========================
  // CRIMINAL — HARD
  // =========================
  {
    title: "The Cipher Killer",
    domain: "criminal",
    difficulty: "hard",

    description: "A serial killer leaves encrypted messages at crime scenes.",
    facts: "The cipher resembles historical encryption patterns.",

    tags: ["serial", "cipher", "premeditation"],

    evidence: [
      {
        type: "Cipher Note",
        summary: "A Greek-shift encoded message found at the scene."
      }
    ],

    witnesses: [],

    judgeEvaluation: {
      keyPoints: [
        "pattern repetition indicates intent",
        "cipher demonstrates premeditation",
        "historical match strengthens inference"
      ],
      redFlags: [
        "treating cipher as random",
        "ignoring repeated symbolic behavior"
      ],
      modelAnswer:
        "The repeated use of structured encryption demonstrates intent and planning, supporting a finding of premeditation."
    }
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    await Case.deleteMany();
    console.log("🗑️ Existing cases cleared");

    await Case.insertMany(seedData);
    console.log("🌱 Cases seeded successfully");

    process.exit();
  } catch (err) {
    console.error("❌ Seeding failed:", err);
    process.exit(1);
  }
}

seed();
