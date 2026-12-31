
import mongoose from "mongoose";

const customGroupSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },

    status: {
      type: String,
      enum: ["active", "archived"],
      default: "active",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);


const CustomGroup =
  mongoose.models.CustomGroup ||
  mongoose.model("CustomGroup", customGroupSchema);

export default CustomGroup;

