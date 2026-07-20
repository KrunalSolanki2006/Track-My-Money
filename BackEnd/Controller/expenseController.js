import Expense from "../Models/expense.js";
import mongoose from "mongoose";

export const addExpense = async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const {
      amount,
      category,        // <-- NEW
      subCategory,
      date,
      paymentMethod,
    } = req.body;

    let finalCategory = category;

    // Run ML only if category is not provided
    if (!finalCategory || finalCategory.trim() === "") {

      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          description: subCategory,
        }),
      });

      if (!response.ok) {
        return res.status(500).json({
          message: "Failed to predict category",
        });
      }

      const prediction = await response.json();

      finalCategory = prediction.category;
    }

    const expense = new Expense({
      amount,
      category: finalCategory,
      subCategory,
      date,
      paymentMethod,
      userId: req.session.userId,
    });

    await expense.save();

    return res.status(201).json(expense);

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Error while storing data",
    });
  }
};

export const getExpenseData = async (req, res) => {
  try {

    const { startYear, startMonth } = req.params;
     
    
    const year = parseInt(startYear);
    const month = parseInt(startMonth) - 1;

    const startDate = new Date(year, month, 1);
    const endDate = new Date(year, month + 1, 1);
   

    const data = await Expense.find({
      userId: req.session.userId,
       date: {
        $gte: startDate,
        $lt: endDate,
      },
    }).sort({ date: -1 });

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: "Error fetching data" });
  }
};

export const getCustomExpensedata = async (req, res) => {
  try {
    const { startDate, endDate } = req.params;
  
    const start = new Date(startDate + "T00:00:00");
    const end = new Date(endDate + "T23:59:59");

    const data = await Expense.find({
      userId: req.session.userId,
      date: {
        $gte: start,
        $lte: end,
      },
    }).sort({ date: -1 });

    res.status(200).json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching data" });
  }
};



export const postselctedMonthDataExpense = async (req, res) => {
  try {
    // ✅ Check login
    if (!req.session.userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { Year, MonthsData } = req.body;

    // ✅ Validation
    if (!Year || !Array.isArray(MonthsData) || MonthsData.length === 0) {
      return res.status(400).json({ message: "Invalid input" });
    }

    // ✅ Convert months to number (important)
    const months = MonthsData.map((m) => Number(m));

    // ✅ MongoDB query (filter by year + selected months)
    const expenses = await Expense.find({
      userId: req.session.userId,
      $expr: {
        $and: [
          { $eq: [{ $year: "$date" }, Number(Year)] },
          { $in: [{ $month: "$date" }, months] }, // Mongo month = 1–12
        ],
      },
    }).sort({ date: -1 });

    // ✅ Optional: total expense
    const totalExpense = expenses.reduce(
      (sum, item) => sum + Number(item.amount || 0),
      0
    );

    // ✅ Final response
    res.status(200).json({
      totalExpense,
      expenses,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching expenses" });
  }
};
export const getExpenseYearData = async (req, res) => {
  try {
    const { startYear } = req.params;
    const year = parseInt(startYear);

    const startDate = new Date(year, 0, 1);
    const endDate = new Date(year + 1, 0, 1);

    const data = await Expense.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(req.session.userId), // 🔥 FIX
          date: { $gte: startDate, $lt: endDate },
        },
      },
      {
        $group: {
          _id: { $month: "$date" },
          items: { $push: "$$ROOT" },        
          totalExpense: { $sum: "$amount" },   
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    const shortMonthNames = [
      "Jan","Feb","Mar","Apr","May","Jun",
      "Jul","Aug","Sep","Oct","Nov","Dec"
    ];


    const fullYearData = shortMonthNames.map((month, index) => {
      const found = data.find(d => d._id === index + 1);

      return {
        month,
        items: found ? found.items : [],
        totalExpense: found ? found.totalExpense : 0,
      };
    });

    res.status(200).json(fullYearData);

  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Error fetching data" });
  }
};
 
export const updateExpense = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedExpense = await Expense.findOneAndUpdate(
      { _id: id, userId: req.session.userId },
      req.body,
      { new: true, runValidators: true },
    );

    if (!updatedExpense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.status(200).json(updatedExpense);
  } catch (error) {
    res.status(500).json({ message: "Error while updating data" });
  }
};

export const deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Expense.findOneAndDelete({
      _id: id,
      userId: req.session.userId,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json({ message: "Expense deleted successfully", deleted });
  } catch (error) {
    res.status(500).json({ message: "Error deleting expense" });
  }
};
