import mongoose from "mongoose";
import dotenv from "dotenv";
import Budget from "./Models/Budget.js"; // change path if needed

dotenv.config();

const userId = new mongoose.Types.ObjectId(
  "6a08393bb350b74e88a37158"
);

async function seedBudgets() {
  await mongoose.connect(process.env.MONGO_URL); // or MONGO_URI

  const budgets = [
    { amount: 12000, date: new Date("2026-01-01") },
    { amount: 13000, date: new Date("2026-02-01") },
    { amount: 12500, date: new Date("2026-03-01") },
    { amount: 14000, date: new Date("2026-04-01") },
    { amount: 13500, date: new Date("2026-05-01") },
    { amount: 15000, date: new Date("2026-06-01") },
    { amount: 16000, date: new Date("2026-07-01") },
    { amount: 15500, date: new Date("2026-08-01") },
    { amount: 17000, date: new Date("2026-09-01") },
    { amount: 18000, date: new Date("2026-10-01") },
    { amount: 17500, date: new Date("2026-11-01") },
    { amount: 20000, date: new Date("2026-12-01") }
  ].map((b) => ({
    ...b,
    mode: "monthly",
    userId
  }));

  // Remove old 2026 budgets for this user
  await Budget.deleteMany({
    userId,
    date: {
      $gte: new Date("2026-01-01"),
      $lt: new Date("2027-01-01")
    }
  });

  // Insert new budgets
  await Budget.insertMany(budgets);

  console.log(`Inserted ${budgets.length} budgets`);

  await mongoose.disconnect();
}

seedBudgets().catch(console.error);