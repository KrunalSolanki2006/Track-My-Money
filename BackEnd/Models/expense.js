import mongoose from "mongoose";

const ExpenseSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    subCategory: {
      type: String,
      required: true,
      trim: true,
    },

    date: {
      type: Date,
      required: true,
    },

    paymentMethod: {
      type: String,
      required: true,
      trim: true,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AccountData",
      required: true,
      index: true,
    },

    // Optional: associates an expense with a custom group
    groupId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CustomGroup",
      default: null,
      index: true,
    },
  },
  { timestamps: true }
);

ExpenseSchema.index({ userId: 1, date: 1 });
ExpenseSchema.index({ userId: 1, groupId: 1, date: 1 });

const ExpenseData =
  mongoose.models.ExpenseData ||
  mongoose.model("ExpenseData", ExpenseSchema);

export default ExpenseData;