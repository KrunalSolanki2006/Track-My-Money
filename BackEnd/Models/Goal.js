import mongoose from "mongoose";

const GoalSchema = new mongoose.Schema(
{
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

    goalName: {
        type: String,
        required: true,
    },

    description: {
        type: String,
        default: "",
    },

    targetAmount: {
        type: Number,
        required: true,
    },

    status: {
        type: String,
        enum: ["ACTIVE", "COMPLETED"],
        default: "ACTIVE",
    }
},
{ timestamps: true }
);

const Goaldata =
  mongoose.models.Goaldata ||
  mongoose.model("Goaldata", GoalSchema);

export default Goaldata;