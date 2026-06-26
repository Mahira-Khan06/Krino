import mongoose from "mongoose";

// Old server.js had the mongoose.connect() call inline, mixed in with
// middleware setup and route mounting. Pulled out so server.js only
// has to say "connect, then start" without knowing the details.
export async function connectDB() {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is not set — copy .env.example to .env first");
  }
  await mongoose.connect(process.env.MONGO_URI);
  console.log("✅ MongoDB connected");
}
