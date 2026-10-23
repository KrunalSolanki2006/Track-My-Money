import express from "express";
import {
  signUp,
  signIn,
  logout,
  authStatus,
  resetPassword,
  sendOTP,
  verifyOTP

} from "../Controller/AccountController.js";


import { protect } from "../Middleware/authMiddleware.js";

const AccountRoutes = express.Router();

AccountRoutes.post("/signup", signUp);
AccountRoutes.post("/signin", signIn);
AccountRoutes.post("/logout", logout);
AccountRoutes.post("/sendOTP", sendOTP);
AccountRoutes.post("/verifyOTP", verifyOTP);
AccountRoutes.post("/resetPassword", resetPassword);
AccountRoutes.get("/status",protect, authStatus);


export default AccountRoutes;
