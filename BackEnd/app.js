import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import session from "express-session";
import MongoStore from "connect-mongo";
import dotenv from "dotenv";
dotenv.config();

import expenseRoutes from "./Routers/expenseRoutes.js";
import budgetRoutes from "./Routers/budgetRoutes.js";
import AccountRoutes from "./Routers/accountRouters.js";
import ProfileRoutes from "./Routers/myProfileRouters.js";
import SavingRoutes from "./Routers/SavingRouters.js";
import voiceRoutes from "./Routers/voiceRoutes.js";
import { isAuthenticated } from "./Middleware/authMiddleware.js"

const DB_PATH =
  "mongodb+srv://ghanshyamsolanki7139_db_user:PASSWORD@ghanshyamcoding.ginoh6y.mongodb.net/ExpenseTracker?appName=GhanshyamCoding";

const app = express();


app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));

app.use(session({
  secret: "krunal Expense Tracker Website",
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: DB_PATH,
    collectionName: "sessions",
  }),
   cookie: {
      httpOnly: true,
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 24, // 1 day
  },
}));


app.use("/api/account", AccountRoutes);



app.use(isAuthenticated);
app.use("/api/expense", expenseRoutes);
app.use("/api/budget", budgetRoutes);
app.use("/api/profile", ProfileRoutes);
app.use("/api/savingData",SavingRoutes);
app.use("/api/voice",voiceRoutes);


const PORT = 3000;

mongoose.connect(DB_PATH)
  .then(() => {
    console.log("Connected to MongoDB");

    app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.log('Error Connecting to Mongo:', err);
  });
