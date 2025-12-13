import mongoose from "mongoose";
import dotenv from "dotenv";
import Case from "../models/Case.js";

dotenv.config();

const seedData = [
  {
    title: "The Missing Diary",
    domain: "criminal",
    difficulty: "easy",
    description: "A student's personal diary goes missing...",
    facts: "Diary lost before event, only 3 had access...",
    tags: ["school", "theft"],
    evidence: [
      { type: "Hallway Camera", summary: "Shows blurred figure." },
      { type: "Locker Record", summary: "Only 3 lockers opened." }
    ],
    witnesses: [
      { name: "Sarah", role: "Friend", personality: "nervous", statement: "I saw someone near the locker.." }
    ]
  },

  {
    title: "The Vanishing Business Partner",
    domain: "corporate",
    difficulty: "medium",
    description: "Co-founder disappears before funding...",
    facts: "Financial inconsistencies, travel history...",
    tags: ["fraud", "startup"],
    evidence: [
      { type: "Bank Statement", summary: "Large transfer before disappearance." }
    ],
    witnesses: [
      { name: "CEO", role: "Partner", personality: "assertive", statement: "We argued that night before the..." }
    ]
  },

  {
    title: "The Cipher Killer",
    domain: "criminal",
    difficulty: "hard",
    description: "Killer leaves encrypted messages...",
    facts: "Ciphers match historical patterns...",
    tags: ["serial", "cyber"],
    evidence: [
      { type: "Cipher Note", summary: "Greek-shift encoded clue." }
    ],
    witnesses: []
  }
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to DB");

  await Case.deleteMany();
  console.log("Cleared existing");

  await Case.insertMany(seedData);
  console.log("Seeded new cases!");

  process.exit();
}

seed();
