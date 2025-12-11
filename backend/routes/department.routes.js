import express from "express";
import {
  createDepartment,
  getAllDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment,
  seedDepartments,
  seedDoctors,
  getPublicDepartments,
} from "../controllers/department.controller.js";
import { isAuthenticated, isAdmin } from "../middleware/auth.middleware.js";

const router = express.Router();

// Admin routes (protected)
router.post("/departments", isAuthenticated, isAdmin, createDepartment);
router.get("/departments", isAuthenticated, isAdmin, getAllDepartments);
router.get("/departments/:id", isAuthenticated, isAdmin, getDepartmentById);
router.put("/departments/:id", isAuthenticated, isAdmin, updateDepartment);
router.delete("/departments/:id", isAuthenticated, isAdmin, deleteDepartment);
router.post("/departments/seed", isAuthenticated, isAdmin, seedDepartments);
router.post("/doctors/seed", isAuthenticated, isAdmin, seedDoctors);

// Public routes (no authentication required)
router.get("/public/departments", getPublicDepartments);

export default router;
