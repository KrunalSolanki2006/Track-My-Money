import mongoose from "mongoose";
import dotenv from "dotenv";
import Expense from "./Models/expense.js";

dotenv.config();

const userId = new mongoose.Types.ObjectId(
  "6a08393bb350b74e88a37158"
);

const categories = [
  { category: "Food", subs: ["Restaurant", "Groceries", "Snacks"] },
  { category: "Transportation", subs: ["Fuel", "Bus", "Auto"] },
  { category: "Bills & Utilities", subs: ["Electricity", "Internet", "Mobile Recharge"] },
  { category: "Shopping", subs: ["Clothes", "Electronics", "Accessories"] },
  { category: "Entertainment", subs: ["Movie", "Games", "OTT Subscription"] },
  { category: "Health", subs: ["Medicine", "Doctor Visit"] },
  { category: "Housing", subs: ["Rent", "Maintenance"] },
  { category: "Travel", subs: ["Train", "Hotel", "Flight"] }
];

const paymentMethods = ["Cash", "Card", "UPI"];

function random(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomAmount(category) {
  switch (category) {
    case "Housing":
      return Math.floor(Math.random() * 8000) + 4000;
    case "Travel":
      return Math.floor(Math.random() * 6000) + 1000;
    case "Shopping":
      return Math.floor(Math.random() * 3000) + 500;
    default:
      return Math.floor(Math.random() * 1500) + 50;
  }
}

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);

  const expenses = [];

  for (let month = 0; month < 12; month++) {
    // 15-25 expenses per month
    const count = Math.floor(Math.random() * 11) + 15;

    for (let i = 0; i < count; i++) {
      const item = random(categories);

      const day = Math.floor(Math.random() * 28) + 1;
      const date = new Date(2026, month, day);

      expenses.push({
        amount: randomAmount(item.category),
        category: item.category,
        subCategory: random(item.subs),
        date,
        paymentMethod: random(paymentMethods),
        userId,
        createdAt: date,
        updatedAt: date
      });
    }
  }

  await Expense.deleteMany({
    userId,
    date: {
      $gte: new Date("2026-01-01"),
      $lt: new Date("2027-01-01")
    }
  });

  await Expense.insertMany(expenses);

  console.log(`Inserted ${expenses.length} expenses`);
  await mongoose.disconnect();
}

seed().catch(console.error);