import Account from "../Models/account.js";
import fs from "fs";
import path from "path";

export const getProfileData = async (req, res) => {
  try {

     if (!req.session.userId) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const id = req.session.userId;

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

    const userId = req.session.userId;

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
      { new: true }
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

    const userId = req.session.userId;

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