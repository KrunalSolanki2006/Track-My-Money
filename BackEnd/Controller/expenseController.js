import Expense from "../Models/expense.js";
import mongoose from "mongoose";
import { createExpense } from "../Services/expenseService.js";
import CustomGroup from "../Models/customGroup.js";

export const addExpense = async (req, res) => {
  try {
    if (!req.user?._id) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const { amount, category, subCategory, date, paymentMethod, groupId } =
      req.body;

    const expense = await createExpense({
      amount,
      category,
      subCategory,
      date,
      paymentMethod,
      groupId: groupId || null,
      userId: req.user._id,
    });

    // Populate the group name before returning the expense
    await expense.populate("groupId", "name");


    return res.status(201).json(expense);
  } catch (error) {
    console.error("Add Expense Error:", error);

    return res.status(500).json({
      message: error.message || "Error while storing expense",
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
      userId: req.user._id,
      date: {
        $gte: startDate,
        $lt: endDate,
      },
    })
      .populate("groupId", "name")
      .sort({ date: -1 });

    res.status(200).json(data);
  } catch (error) {
    console.error("Error fetching expenses:", error);
    res.status(500).json({ message: "Error fetching data" });
  }
};

export const getCustomExpensedata = async (req, res) => {
  try {
    const { startDate, endDate } = req.params;

    const start = new Date(startDate + "T00:00:00");
    const end = new Date(endDate + "T23:59:59.999");

    const data = await Expense.find({
      userId: req.user._id,
      date: {
        $gte: start,
        $lte: end,
      },
    })
      .populate("groupId", "name")
      .sort({ date: -1 });

    res.status(200).json(data);
  } catch (error) {
    console.error("Error fetching custom date expenses:", error);
    res.status(500).json({ message: "Error fetching data" });
  }
};

export const postselctedMonthDataExpense = async (req, res) => {
  try {
    // ✅ Check login
    if (!req.user._id) {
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
      userId: req.user._id,
      $expr: {
        $and: [
          { $eq: [{ $year: "$date" }, Number(Year)] },
          { $in: [{ $month: "$date" }, months] },
        ],
      },
    })
      .populate("groupId", "name")
      .sort({ date: -1 });

    // ✅ Optional: total expense
    const totalExpense = expenses.reduce(
      (sum, item) => sum + Number(item.amount || 0),
      0,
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
          userId: new mongoose.Types.ObjectId(req.user._id), // 🔥 FIX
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
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const fullYearData = shortMonthNames.map((month, index) => {
      const found = data.find((d) => d._id === index + 1);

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
    const { groupId, ...updates } = req.body;

    if (groupId) {
      if (!mongoose.isValidObjectId(groupId)) {
        return res.status(400).json({
          message: "Invalid group ID",
        });
      }

      const group = await CustomGroup.findOne({
        _id: groupId,
        userId: req.user._id,
      });

      if (!group) {
        return res.status(404).json({
          message: "Custom group not found",
        });
      }
    }

    const updatedExpense = await Expense.findOneAndUpdate(
      {
        _id: id,
        userId: req.user._id,
      },
      {
        ...updates,
        groupId: groupId || null,
      },
      {
        new: true,
        runValidators: true,
      }
    ).populate("groupId", "name");

    if (!updatedExpense) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }

    return res.status(200).json(updatedExpense);
  } catch (error) {
    console.error("Update Expense Error:", error);

    return res.status(500).json({
      message: "Error while updating data",
    });
  }
};

export const deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Expense.findOneAndDelete({
      _id: id,
      userId: req.user._id,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json({ message: "Expense deleted successfully", deleted });
  } catch (error) {
    res.status(500).json({ message: "Error deleting expense" });
  }
};
