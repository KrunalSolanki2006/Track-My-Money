import mongoose from "mongoose";

const BudgetSchema = new mongoose.Schema({
  amount: {
    type: Number,
    required: true,
  },

  mode: {
    type: String,
    default: "monthly",
  },

    date: {
      type: Date,
      required: true
    },

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "AccountData",
    required: true,
  }
});

BudgetSchema.index({ userId: 1, date: 1 });

export default mongoose.models.BudgetData || mongoose.model("BudgetData", BudgetSchema);

