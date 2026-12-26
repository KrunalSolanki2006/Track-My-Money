import express from "express";

import {
  createCustomGroup,
  getCustomGroups,
  getCustomGroupById,
  updateCustomGroup,
  updateCustomGroupStatus,
  getCustomGroupSummary,
  deleteCustomGroup,
  updateExpenseById,
  deleteExpenseById,
} from "../Controller/customGroupController.js";


import { protect } from "../Middleware/authMiddleware.js";

const CustomGroupRoutes = express.Router();

// Create a group
CustomGroupRoutes.post("/",protect, createCustomGroup);

// List groups: ?status=active, ?status=archived, or ?status=all
CustomGroupRoutes.get("/",protect,  getCustomGroups);

// Dashboard summary
CustomGroupRoutes.get("/summary",protect, getCustomGroupSummary);

// Read one group
CustomGroupRoutes.get("/:id",protect, getCustomGroupById);

// Update name/description
CustomGroupRoutes.put("/:id",protect, updateCustomGroup);

// Archive or restore a group
CustomGroupRoutes.patch("/:id/status",protect, updateCustomGroupStatus);

CustomGroupRoutes.delete("/:id", protect, deleteCustomGroup);

CustomGroupRoutes.put("/:id", protect, updateExpenseById);

CustomGroupRoutes.delete("/:id", protect, deleteExpenseById);

export default CustomGroupRoutes;