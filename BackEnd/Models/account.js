import mongoose from "mongoose";

const AccountSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    profileImage: {
      type: String,
      default: "",
    },

    // Signup OTP
    otp: {
      type: String,
      default: null,
    },

    otpExpire: {
      type: Date,
      default: null,
    },

    // Email Verification
    isVerified: {
      type: Boolean,
      default: false,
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