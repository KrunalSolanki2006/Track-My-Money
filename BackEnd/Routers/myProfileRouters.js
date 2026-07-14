import express from "express";
import { 
  getProfileData,
  uploadProfileImage,
  deleteProfileImage
} from "../Controller/ProfileController.js";
import upload from "../Middleware/upload.js";
import {isAuthenticated} from "../Middleware/authMiddleware.js";


const ProfileRoutes = express.Router();


ProfileRoutes.get("/MyProfile", getProfileData);
ProfileRoutes.post("/upload-profile",isAuthenticated,upload.single("profileImage"),uploadProfileImage);
ProfileRoutes.delete( "/delete-profile-image" ,isAuthenticated,deleteProfileImage);


export default ProfileRoutes;
