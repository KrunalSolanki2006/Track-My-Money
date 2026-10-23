import express from "express";
import { 
  getProfileData,
  uploadProfileImage,
  deleteProfileImage
} from "../Controller/ProfileController.js";
import upload from "../Middleware/upload.js";


import { protect } from "../Middleware/authMiddleware.js";

const ProfileRoutes = express.Router();


ProfileRoutes.get("/MyProfile",protect, getProfileData);
ProfileRoutes.post("/upload-profile",protect,upload.single("profileImage"),uploadProfileImage);
ProfileRoutes.delete( "/delete-profile-image",protect,deleteProfileImage);


export default ProfileRoutes;
