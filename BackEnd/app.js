
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import path from "path";

dotenv.config();

// Routes
import expenseRoutes from "./Routers/expenseRoutes.js";
import budgetRoutes from "./Routers/budgetRoutes.js";
import AccountRoutes from "./Routers/accountRouters.js";
import ProfileRoutes from "./Routers/myProfileRouters.js";
import SavingRoutes from "./Routers/SavingRouters.js";
import chatbotRoutes from "./Routers/chatbotRoutes.js";
import CustomGroupRoutes from "./Routers/customeGroupRoutes.js";


const app = express();


// ==========================================
// MIDDLEWARE
// ==========================================

// CORS
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Parse JSON
app.use(express.json());

// Parse form data
app.use(express.urlencoded({ extended: true }));

// Parse cookies
app.use(cookieParser());

// Static uploaded files
app.use("/uploads", express.static("uploads"));


// ==========================================
// ROUTES
// ==========================================

// Authentication
app.use("/api/account", AccountRoutes);

// Expense
app.use("/api/expense", expenseRoutes);

// Budget
app.use("/api/budget", budgetRoutes);

// Profile
app.use("/api/profile", ProfileRoutes);

// Saving
app.use("/api/savingData", SavingRoutes);

// AI
app.use("/api/chatbot", chatbotRoutes);

app.use("/api/custom-groups", CustomGroupRoutes);

// ==========================================
// REPORTS
// ==========================================

app.use(
  "/reports",
  express.static(path.join(process.cwd(), "Reports"))
);


// ==========================================
// SERVER
// ==========================================

const PORT = 3000;

const DB_PATH = process.env.DB_PATH;

mongoose
  .connect(DB_PATH)
  .then(() => {
    console.log("Connected to MongoDB");

    app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Error Connecting to Mongo:", err);
  });