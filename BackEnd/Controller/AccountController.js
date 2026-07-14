import Account from "../Models/account.js";
import bcrypt from "bcryptjs";
import { check, validationResult } from "express-validator";
import sendEmail from "../utils/sendEmail.js";
import sendWelcomeMail from "../Utils/WelcomMail.js";
import sendOtpMail from "../Utils/AuthOTP.js";
import sendResetPasswordMail from "../Utils/ForgetPassOTP.js";



export const signUp = [

  check("name")
    .trim()
    .isLength({ min: 2 })
    .withMessage("Name should be at least 2 characters long")
    .matches(/^[A-Za-z\s]+$/)
    .withMessage("Name should contain only alphabets"),

  check("email")
    .isEmail()
    .withMessage("Please enter valid email")
    .normalizeEmail(),

  check("password")
    .isLength({ min: 8 })
    .withMessage("Password must be 8 characters")
    .matches(/[A-Z]/)
    .withMessage("Must contain uppercase")
    .matches(/[a-z]/)
    .withMessage("Must contain lowercase")
    .matches(/[0-9]/)
    .withMessage("Must contain number")
    .matches(/[!@#$%^&*]/)
    .withMessage("Must contain special character"),

  check("confirmpassword").custom((value, { req }) => {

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
          success: false,
          errors: errors.array(),
        });
      }

      const { name, email, password } = req.body;

      // Check Existing User
      const existingUser = await Account.findOne({ email });

      // Hash Password
      const hashedPassword = await bcrypt.hash(password, 12);

      // Generate OTP
      const otp = String(
        Math.floor(100000 + Math.random() * 900000)
      );

      // VERIFIED USER EXISTS
      if (existingUser && existingUser.isVerified) {

        return res.status(409).json({
          success: false,
          message: "Email already registered",
        });
      }

      // UNVERIFIED USER EXISTS
      if (existingUser && !existingUser.isVerified) {

        existingUser.name = name;

        existingUser.password = hashedPassword;

        existingUser.otp = otp;

        existingUser.otpExpire =
          Date.now() + 5 * 60 * 1000;

        try {

          await sendOtpMail(email, otp);

        } catch (error) {

          console.log(error);

          return res.status(400).json({
            success: false,
            message: "Invalid Email Address",
          });
        }

        await existingUser.save();

        return res.status(200).json({
          success: true,
          message: "OTP resent successfully",
        });
      }

      // SEND OTP MAIL
      try {

        await sendOtpMail(email, otp);

      } catch (error) {

        console.log(error);

        return res.status(400).json({
          success: false,
          message: "Invalid Email Address",
        });
      }

      // CREATE NEW USER
      const user = new Account({

        name,
        email,

        password: hashedPassword,

        otp,

        otpExpire:
          Date.now() + 5 * 60 * 1000,

        isVerified: false,
      });

      await user.save();

      return res.status(201).json({
        success: true,
        message: "OTP sent successfully",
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



export const SignUpVerifyOTP = async (req, res) => {

  try {

    const { email, otp } = req.body;

    const user = await Account.findOne({ email });

    if (!user) {

      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // OTP CHECK
    if (String(user.otp) !== String(otp)) {

      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    // OTP EXPIRY CHECK
    if (user.otpExpire < Date.now()) {

      return res.status(400).json({
        success: false,
        message: "OTP Expired",
      });
    }

    user.isVerified = true;

    user.otp = null;

    user.otpExpire = null;

    await user.save();

await sendWelcomeMail(
  user.email,
  user.name
);

return res.status(200).json({
  success: true,
  message: "Email verified successfully",
});

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const signIn = [
  check("email").isEmail().withMessage("Valid email required"),
  check("password").notEmpty().withMessage("Password required"),

  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array(),
        });
      }

      const { email, password } = req.body;

      const user = await Account.findOne({ email });
      if (!user) {
        return res.status(400).json({
          success: false,
          message: "Invalid email or password",
        });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({
          success: false,
          message: "Invalid email or password",
        });
      }

      req.session.userId = user._id;

      res.json({
        success: true,
        message: "Login successful",
      });
    } catch (err) {
      console.error("SIGNIN ERROR:", err);
      res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  },
];

export const logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Logout failed",
      });
    }

    res.clearCookie("connect.sid");

    res.json({
      success: true,
      message: "Logged out successfully",
    });
  });
};

export const authStatus = (req, res) => {
  try {
     
    if (!req.session || !req.session.userId){
      return res.json({ isLoggedIn: false });
    }

    return res.json({
      isLoggedIn: true,
      userId: req.session.userId,
    });
  } catch (error) {
    console.error("AuthStatus Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};


export const sendOTP = async (req,res) => {

  try{

    const { email } = req.body;

    if(!email)
    {
      return res.status(400).json({message: "Email required"});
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

  }catch (error){
    console.error(error);
    return res.status(500).json({ message: "Server error" });

  }

}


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