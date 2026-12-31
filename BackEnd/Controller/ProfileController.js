import Account from "../Models/account.js";
import Budget from "../models/Budget.js";
import CustomGroup from "../models/customGroup.js";
import Expense from "../models/expense.js";
import Goal from "../models/Goal.js";
import fs from "fs";
import path from "path";

export const getProfileData = async (req, res) => {
  try {
    if (!req.user._id) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const id = req.user._id;

    const data = await Account.findById(id);

    if (!data) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: "Error fetching data" });
  }
};

export const uploadProfileImage = async (req, res) => {
  try {
    const userId = req.user._id;

    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded",
      });
    }

    const imageUrl = `http://localhost:3000/uploads/${req.file.filename}`;

    const updatedUser = await Account.findByIdAndUpdate(
      userId,
      {
        profileImage: imageUrl,
      },
      { new: true },
    );

    res.status(200).json({
      message: "Image uploaded successfully",
      profileImage: updatedUser.profileImage,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const deleteProfileImage = async (req, res) => {
  try {
    const userId = req.user._id;

    const user = await Account.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Delete image file from uploads folder
    if (user.profileImage) {
      const imageName = user.profileImage.split("/uploads/")[1];

      const imagePath = path.join("uploads", imageName);

      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    // Remove image from database
    user.profileImage = "";

    await user.save();

    res.status(200).json({
      message: "Profile image deleted successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const updateProfileName = async (req, res) => {
  try {
    const { name } = req.body;
    const userId = req.user._id;

    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid name",
      });
    }

    const updatedUser = await Account.findByIdAndUpdate(
      userId,
      { $set: { name: name.trim() } },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Name updated successfully",
      name: updatedUser.name,
    });
  } catch (error) {
    console.error("Error updating name:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update name",
    });
  }
};


export const deleteUserAccount = async (req, res) => {
  try {
    const userId = req.user.id;

    // Delete user's associated data
    await Expense.deleteMany({ userId });
    await Budget.deleteMany({ userId });
    await Goal.deleteMany({ userId });
    await CustomGroup.deleteMany({ userId });

    // Delete user account
    const deletedAccount = await Account.findByIdAndDelete(userId);

    if (!deletedAccount) {
      return res.status(404).json({
        success: false,
        message: "Account not found",
      });
    }

    res.clearCookie("token");

    return res.status(200).json({
      success: true,
      message: "Account and associated data deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting account:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete account",
    });
  }
};