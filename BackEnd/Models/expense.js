import mongoose from "mongoose";

const ExpenseSchema = new mongoose.Schema({
  amount: {
    type: Number,
    required: true,
  },

  category: {
    type: String,
    required: true,
  },

  subCategory: {
    type: String,
    required: true,
  },

  date: {
    type: Date,
    required: true,
  },

  paymentMethod: {
    type: String,
    required: true,
  },

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "AccountData",
    required: true,
    index: true
  }

}, { timestamps: true });

ExpenseSchema.index({ userId: 1, date: 1 });


export default mongoose.model("ExpenseData", ExpenseSchema);

