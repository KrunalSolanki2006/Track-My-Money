import Budget from "../Models/Budget.js";
import mongoose from "mongoose";

export const addBudget = async (req, res) => {
  try {
    if (!req.user._id) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { amount, mode, date } = req.body;

    const budget = new Budget({
      amount,
      mode,
      date,
      userId: req.user._id,
    });

    await budget.save();
    res.status(201).json(budget);
  } catch (error) {
    res.status(500).json({ message: "Error while storing data" });
  }
};

export const getBudgetData = async (req, res) => {
  try {
    const { startYear, startMonth } = req.params;

    const year = parseInt(startYear);
    const month = parseInt(startMonth) - 1;

    const startDate = new Date(year, month, 1);
    const endDate = new Date(year, month + 1, 1);

    const data = await Budget.find({
      userId: req.user._id,
      date: {
        $gte: startDate,
        $lt: endDate,
      },
    }).sort({ date: -1 });

    const totalBudget = data.reduce(
      (sum, item) => sum + Number(item.amount || 0),
      0,
    );

    res.status(200).json({
      totalBudget,
      budgets: data,
      // 👈 keep original data also
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching data" });
  }
};

export const getCustomBudgetdata = async (req, res) => {
  try {
    const { startDate, endDate } = req.params;

    const start = new Date(startDate + "T00:00:00");
    const end = new Date(endDate + "T23:59:59");

    let monthsSet = new Set();
    let current = new Date(start);

    while (current <= end) {
      monthsSet.add(`${current.getFullYear()}-${current.getMonth()}`);
      current.setDate(1);
      current.setMonth(current.getMonth() + 1);
    }

    const uniqueMonths = Array.from(monthsSet).map((item) => {
      const [year, month] = item.split("-");
      return {
        year: Number(year),
        month: Number(month),
      };
    });

    const budgets = await Budget.find({
      userId: req.user._id,
      $or: uniqueMonths.map((m) => ({
        $expr: {
          $and: [
            { $eq: [{ $year: "$date" }, m.year] },
            { $eq: [{ $month: "$date" }, m.month + 1] },
          ],
        },
      })),
    });

    const totalBudget = budgets.reduce(
      (sum, item) => sum + Number(item.amount || 0),
      0,
    );

    // ✅ SAME FORMAT
    res.status(200).json({
      totalBudget,
      budgets,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching budget" });
  }
};

export const postselctedMonthDataBudget = async (req, res) => {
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

    // ✅ Convert months to number
    const months = MonthsData.map((m) => Number(m));

    // ✅ MongoDB filter (year + selected months)
    const budgets = await Budget.find({
      userId: req.user._id,
      $expr: {
        $and: [
          { $eq: [{ $year: "$date" }, Number(Year)] },
          { $in: [{ $month: "$date" }, months] }, // Mongo month = 1–12
        ],
      },
    }).sort({ date: -1 });

    // ✅ Total Budget
    const totalBudget = budgets.reduce(
      (sum, item) => sum + Number(item.amount || 0),
      0,
    );

    // ✅ Final response (BEST PRACTICE)
    res.status(200).json({
      totalBudget,
      budgets,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching budget" });
  }
};

export const updateBudget = async (req, res) => {
  try {
    const { id } = req.params;

    // validate ObjectId
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid budget id",
      });
    }

    const updatedBudget = await Budget.findOneAndUpdate(
      {
        _id: id,
        userId: req.user._id,
      },
      {
        amount: Number(req.body.amount),
        date: req.body.date,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!updatedBudget) {
      return res.status(404).json({
        message: "Budget not found",
      });
    }

    res.status(200).json(updatedBudget);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Error while updating budget",
    });
  }
};
