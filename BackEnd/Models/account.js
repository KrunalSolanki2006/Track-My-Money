import mongoose from "mongoose";

const AccountSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    profileImage: {
      type: String,
      default: "",
    },

    // Forgot Password OTP
    resetOtp: {
      type: String,
      default: null,
    },

    resetOtpExpiry: {
      type: Date,
      default: null,
    },
  },

  {
    timestamps: true,
  }
);

const Account =
  mongoose.models.AccountData ||
  mongoose.model("AccountData", AccountSchema);

export default Account;