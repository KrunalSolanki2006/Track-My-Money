import mongoose from "mongoose";
import CustomGroup from "../Models/customGroup.js";
import Expense from "../Models/expense.js";

// Helper: validate MongoDB IDs
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// 1. Create a custom group
export const createCustomGroup = async (req, res) => {
  try {
    const userId = req.user._id;
    const { name, description = "" } = req.body;

    if (!userId) {
      return res.status(401).json({ message: "Please log in first." });
    }

    if (!name || !name.trim()) {
      return res.status(400).json({ message: "Group name is required." });
    }

    const group = await CustomGroup.create({
      userId,
      name: name.trim(),
      description: description.trim(),
      status: "active",
    });

    return res.status(201).json({
      message: "Custom group created successfully.",
      group,
    });
  } catch (error) {
    console.error("Create custom group:", error);
    return res.status(500).json({ message: "Failed to create custom group." });
  }
};

// 2. Get all custom groups
export const getCustomGroups = async (req, res) => {
  try {
    const userId = req.user._id;

    if (!userId) {
      return res.status(401).json({
        message: "Please log in first.",
      });
    }

    const status = req.query.status || "active";

    if (!["active", "archived", "all"].includes(status)) {
      return res.status(400).json({
        message: "Invalid group status.",
      });
    }

    const matchStage = {
      userId: new mongoose.Types.ObjectId(userId),
    };

    if (status !== "all") {
      matchStage.status = status;
    }

    const groups = await CustomGroup.aggregate([
      {
        $match: matchStage,
      },
      {
        $lookup: {
          from: Expense.collection.name,
          let: {
            groupId: "$_id",
            ownerId: "$userId",
          },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ["$groupId", "$$groupId"] },
                    { $eq: ["$userId", "$$ownerId"] },
                  ],
                },
              },
            },
            {
              $group: {
                _id: null,
                totalSpent: {
                  $sum: "$amount",
                },
                transactionCount: {
                  $sum: 1,
                },
              },
            },
          ],
          as: "expenseStats",
        },
      },
      {
        $addFields: {
          totalSpent: {
            $ifNull: [
              {
                $arrayElemAt: [
                  "$expenseStats.totalSpent",
                  0,
                ],
              },
              0,
            ],
          },
          transactionCount: {
            $ifNull: [
              {
                $arrayElemAt: [
                  "$expenseStats.transactionCount",
                  0,
                ],
              },
              0,
            ],
          },
        },
      },
      {
        $project: {
          expenseStats: 0,
        },
      },
      {
        $sort: {
          createdAt: -1,
        },
      },
    ]);

    return res.status(200).json({
      groups,
    });
  } catch (error) {
    console.error("Get custom groups:", error);
    return res.status(500).json({
      message: "Failed to fetch custom groups.",
    });
  }
};

// Get one custom group with all its expenses
export const getCustomGroupById = async (req, res) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;

    if (!userId) {
      return res.status(401).json({
        message: "Please log in first.",
      });
    }

    if (!isValidId(id)) {
      return res.status(400).json({
        message: "Invalid group ID.",
      });
    }

    // Find the group belonging to the logged-in user
    const group = await CustomGroup.findOne({
      _id: id,
      userId,
    });

    if (!group) {
      return res.status(404).json({
        message: "Custom group not found.",
      });
    }

    // Find every expense linked to this group
    const expenses = await Expense.find({
      userId,
      groupId: group._id,
    }).sort({ date: -1 });

    // Calculate the group's total spending
    const totalSpent = expenses.reduce(
      (total, expense) => total + Number(expense.amount || 0),
      0
    );

    return res.status(200).json({
      group,
      expenses,
      totalSpent,
      transactionCount: expenses.length,
    });
  } catch (error) {
    console.error("Get custom group details:", error);

    return res.status(500).json({
      message: "Failed to fetch group details and expenses.",
    });
  }
};

// 4. Update a custom group
export const updateCustomGroup = async (req, res) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;
    const { name, description } = req.body;

    if (!userId) {
      return res.status(401).json({ message: "Please log in first." });
    }

    if (!isValidId(id)) {
      return res.status(400).json({ message: "Invalid group ID." });
    }

    if (
      name !== undefined &&
      (typeof name !== "string" || !name.trim())
    ) {
      return res.status(400).json({ message: "Group name cannot be empty." });
    }

    if (
      description !== undefined &&
      typeof description !== "string"
    ) {
      return res.status(400).json({ message: "Invalid description." });
    }

    const group = await CustomGroup.findOne({ _id: id, userId });

    if (!group) {
      return res.status(404).json({ message: "Custom group not found." });
    }

    if (group.status === "archived") {
      return res.status(400).json({
        message: "Restore the group before editing it.",
      });
    }

    if (name !== undefined) group.name = name.trim();
    if (description !== undefined) group.description = description.trim();

    await group.save();

    return res.status(200).json({
      message: "Custom group updated successfully.",
      group,
    });
  } catch (error) {
    console.error("Update custom group:", error);
    return res.status(500).json({ message: "Failed to update custom group." });
  }
};

// 5. Archive or restore a group
export const updateCustomGroupStatus = async (req, res) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;
    const { status } = req.body;

    if (!userId) {
      return res.status(401).json({ message: "Please log in first." });
    }

    if (!isValidId(id)) {
      return res.status(400).json({ message: "Invalid group ID." });
    }

    if (!["active", "archived"].includes(status)) {
      return res.status(400).json({
        message: 'Status must be "active" or "archived".',
      });
    }

    const group = await CustomGroup.findOne({ _id: id, userId });

    if (!group) {
      return res.status(404).json({ message: "Custom group not found." });
    }

    // Only change the group's status. Do not delete its expenses.
    group.status = status;
    await group.save();

    return res.status(200).json({
      message: `Group ${status === "archived" ? "archived" : "restored"} successfully.`,
      group,
    });
  } catch (error) {
    console.error("Update group status:", error);
    return res.status(500).json({ message: "Failed to update group status." });
  }
};

// 7. Custom Grouping Dashboard summary
export const getCustomGroupSummary = async (req, res) => {
  try {
    const userId = req.user._id;

    if (!userId) {
      return res.status(401).json({ message: "Please log in first." });
    }

    const [groups, expenseStats] = await Promise.all([
      CustomGroup.aggregate([
        { $match: { userId: new mongoose.Types.ObjectId(userId) } },
        {
          $lookup: {
            from: Expense.collection.name,
            let: { groupId: "$_id", ownerId: "$userId" },
            pipeline: [
              {
                $match: {
                  $expr: {
                    $and: [
                      { $eq: ["$groupId", "$$groupId"] },
                      { $eq: ["$userId", "$$ownerId"] },
                    ],
                  },
                },
              },
              {
                $group: {
                  _id: null,
                  totalSpent: { $sum: "$amount" },
                  transactionCount: { $sum: 1 },
                },
              },
            ],
            as: "expenseStats",
          },
        },
        {
          $addFields: {
            totalSpent: {
              $ifNull: [
                { $arrayElemAt: ["$expenseStats.totalSpent", 0] },
                0,
              ],
            },
            transactionCount: {
              $ifNull: [
                { $arrayElemAt: ["$expenseStats.transactionCount", 0] },
                0,
              ],
            },
          },
        },
        { $project: { expenseStats: 0 } },
        { $sort: { totalSpent: -1 } },
      ]),
      Expense.aggregate([
        {
          $match: {
            userId: new mongoose.Types.ObjectId(userId),
            groupId: { $ne: null },
          },
        },
        {
          $group: {
            _id: null,
            totalSpent: { $sum: "$amount" },
            transactionCount: { $sum: 1 },
          },
        },
      ]),
    ]);

    const totalSpent = expenseStats[0]?.totalSpent ?? 0;
    const totalTransactions = expenseStats[0]?.transactionCount ?? 0;

    const activeGroups = groups.filter((group) => group.status === "active");
    const archivedGroups = groups.filter(
      (group) => group.status === "archived"
    );

    const highestSpendingGroup = groups.reduce(
      (highest, group) =>
        !highest || group.totalSpent > highest.totalSpent ? group : highest,
      null
    );

    return res.status(200).json({
      summary: {
        totalSpent,
        totalGroups: groups.length,
        activeGroups: activeGroups.length,
        archivedGroups: archivedGroups.length,
        totalTransactions,
        highestSpendingGroup,
      },
      groups,
    });
  } catch (error) {
    console.error("Custom group summary:", error);
    return res.status(500).json({
      message: "Failed to load custom grouping dashboard.",
    });
  }
};

// Permanently delete a group and its associated expenses.
export const deleteCustomGroup = async (req, res) => {
  try {
    const userId = req.user?._id;
    const { id } = req.params;

    if (!userId) {
      return res.status(401).json({
        message: "Please log in first.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid group ID.",
      });
    }

    const group = await CustomGroup.findOne({
      _id: id,
      userId,
    });

    if (!group) {
      return res.status(404).json({
        message: "Custom group not found.",
      });
    }

    // Delete only expenses owned by this user and linked to this group.
    // If deletion fails, do not delete the group document.
    const result = await Expense.deleteMany({
      userId,
      groupId: group._id,
    });

    if (!result.acknowledged) {
      throw new Error("Could not delete associated expenses.");
    }

    await CustomGroup.deleteOne({
      _id: group._id,
      userId,
    });

    return res.status(200).json({
      message: "Group and associated expenses deleted successfully.",
      deletedExpenses: result.deletedCount,
      groupId: group._id,
    });
  } catch (error) {
    console.error("Delete custom group:", error);

    return res.status(500).json({
      message: "Failed to delete custom group and its expenses.",
    });
  }
};

// Update an expense belonging to the logged-in user.
export const updateExpenseById = async (req, res) => {
  try {
    const userId = req.user?._id;
    const { id } = req.params;
    const { amount, category, subCategory, date, paymentMethod } = req.body;

    if (!userId) {
      return res.status(401).json({ message: "Please log in first." });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid expense ID." });
    }

    const expense = await Expense.findOne({ _id: id, userId });

    if (!expense) {
      return res.status(404).json({ message: "Expense not found." });
    }

    if (amount !== undefined) {
      const numericAmount = Number(amount);

      if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
        return res.status(400).json({
          message: "Amount must be greater than zero.",
        });
      }

      expense.amount = numericAmount;
    }

    if (category !== undefined) {
      if (typeof category !== "string" || !category.trim()) {
        return res.status(400).json({
          message: "Category is required.",
        });
      }

      expense.category = category.trim();
    }

    if (subCategory !== undefined) {
      if (typeof subCategory !== "string") {
        return res.status(400).json({
          message: "Invalid description.",
        });
      }

      expense.subCategory = subCategory.trim();
    }

    if (date !== undefined) {
      const parsedDate = new Date(date);

      if (Number.isNaN(parsedDate.getTime())) {
        return res.status(400).json({
          message: "Invalid expense date.",
        });
      }

      expense.date = parsedDate;
    }

    if (paymentMethod !== undefined) {
      if (typeof paymentMethod !== "string") {
        return res.status(400).json({
          message: "Invalid payment method.",
        });
      }

      expense.paymentMethod = paymentMethod.trim();
    }

    await expense.save();

    return res.status(200).json({
      message: "Expense updated successfully.",
      expense,
    });
  } catch (error) {
    console.error("Update expense:", error);

    return res.status(500).json({
      message: "Failed to update expense.",
    });
  }
};

// Permanently delete one expense belonging to the logged-in user.
export const deleteExpenseById = async (req, res) => {
  try {
    const userId = req.user?._id;
    const { id } = req.params;

    if (!userId) {
      return res.status(401).json({ message: "Please log in first." });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid expense ID." });
    }

    const expense = await Expense.findOneAndDelete({
      _id: id,
      userId,
    });

    if (!expense) {
      return res.status(404).json({ message: "Expense not found." });
    }

    return res.status(200).json({
      message: "Expense deleted successfully.",
      expenseId: expense._id,
    });
  } catch (error) {
    console.error("Delete expense:", error);

    return res.status(500).json({
      message: "Failed to delete expense.",
    });
  }
};