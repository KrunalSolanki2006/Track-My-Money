import express from "express";
import {
  signUp,
  signIn,
  logout,
  authStatus,
  sendOTP,
  verifyOTP,
   SignUpVerifyOTP,
  resetPassword,

} from "../Controller/AccountController.js";

const AccountRoutes = express.Router();

AccountRoutes.post("/signup", signUp);
AccountRoutes.post("/signin", signIn);
AccountRoutes.post("/logout", logout);

AccountRoutes.post("/sendOTP", sendOTP);
AccountRoutes.post("/verifyOTP", verifyOTP);
AccountRoutes.post("/signup/verify-otp", SignUpVerifyOTP);
AccountRoutes.post("/resetPassword", resetPassword);

AccountRoutes.get("/status", authStatus);


export default AccountRoutes;
