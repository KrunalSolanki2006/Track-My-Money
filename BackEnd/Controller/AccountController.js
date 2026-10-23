import Account from "../Models/account.js";
import bcrypt from "bcryptjs";
import { check, validationResult } from "express-validator";
import sendResetPasswordMail from "../Utils/ForgetPassOTP.js";
import { generateToken } from "../Utils/generateToken.js";

export const signUp = [
  check("name")
    .trim()
    .isLength({ min: 2 })
    .withMessage("Name should be at least 2 characters long")
    .matches(/^[A-Za-z\s]+$/)
    .withMessage("Name should contain only alphabets"),

  check("email")
    .isEmail()
    .withMessage("Please enter a valid email")
    .normalizeEmail(),

  check("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters")
    .matches(/[A-Z]/)
    .withMessage("Must contain uppercase")
    .matches(/[a-z]/)
    .withMessage("Must contain lowercase")
    .matches(/[0-9]/)
    .withMessage("Must contain number")
    .matches(/[!@#$%^&*]/)
    .withMessage("Must contain special character"),

  async (req, res) => {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array(),
        });
      }

      const { name, email, password } = req.body;

      // Check existing user
      const existingUser = await Account.findOne({ email });

      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: "Email already registered",
        });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 12);

      // Create user
      const user = await Account.create({
        name,
        email,
        password: hashedPassword,
      });

      return res.status(201).json({
        success: true,
        message: "Account created successfully",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "Server Error",
      });
    }
  },
];

export const signIn = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate fields
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // Find user
    const user = await Account.findOne({
      email: email.toLowerCase(),
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Compare password
    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Generate JWT
    const token = generateToken(user);

    // Store JWT in HttpOnly Cookie
    res.cookie("token", token, {
      httpOnly: true,

      // Local development
      secure: process.env.NODE_ENV === "production",

      // localhost frontend + localhost backend
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",

      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        profileImage: user.profileImage,
      },
    });
  } catch (error) {
    console.error("Signin Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong during login",
    });
  }
};



export const verifyOTP = async (req,res) => {

  try{
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ message: "Email and OTP required" });
    }

    const user = await Account.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.resetOtp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    if (user.resetOtpExpiry < Date.now()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    return res.json({ success: true, message: "OTP verified" });


  }catch (error)
  {
     res.status(500).json({ message: "Server error" });
  }

}

export const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,

    secure: process.env.NODE_ENV === "production",

    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  });

  return res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
};

export const authStatus = (req, res) => {
  try {
    return res.status(200).json({
      isLoggedIn: true,
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        profileImage: req.user.profileImage,
      },
    });
  } catch (error) {
    console.error("AuthStatus Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const sendOTP = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email required" });
    }

    const existingUser = await Account.findOne({ email });
    if (!existingUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    existingUser.resetOtp = otp;
    existingUser.resetOtpExpiry = Date.now() + 10 * 60 * 1000;
    await existingUser.save();

    await sendResetPasswordMail(email, otp);

    return res.json({ message: "OTP sent" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};

export const resetPassword = [
  check("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters")
    .matches(/[A-Z]/)
    .withMessage("Must contain uppercase letter")
    .matches(/[a-z]/)
    .withMessage("Must contain lowercase letter")
    .matches(/[0-9]/)
    .withMessage("Must contain a number")
    .matches(/[!@#$%^&*]/)
    .withMessage("Must contain a special character"),

  check("confirmPassword").custom((value, { req }) => {
    if (value !== req.body.password) {
      throw new Error("Passwords do not match");
    }
    return true;
  }),

  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          errors: errors.array(),
        });
      }

      const { email, otp, password } = req.body;

      if (!email || !otp || !password) {
        return res.status(400).json({
          errors: [{ msg: "Email, OTP and password are required" }],
        });
      }

      const user = await Account.findOne({ email });
      if (!user) {
        return res.status(404).json({
          errors: [{ msg: "User not found" }],
        });
      }

      if (!user.resetOtp || user.resetOtp !== String(otp)) {
        return res.status(400).json({
          errors: [{ msg: "Invalid OTP" }],
        });
      }

      if (!user.resetOtpExpiry || user.resetOtpExpiry < Date.now()) {
        return res.status(400).json({
          errors: [{ msg: "OTP expired" }],
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      user.password = hashedPassword;

      user.resetOtp = undefined;
      user.resetOtpExpiry = undefined;
      await user.save();

      return res.json({
        success: true,
        message: "Password reset successful",
      });
    } catch (error) {
      console.error("Reset Password Error:", error);
      return res.status(500).json({
        errors: [{ msg: "Server error" }],
      });
    }
  },
];
