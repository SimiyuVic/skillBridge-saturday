import express from "express";
import { 
    allUsers, 
    dashboardData, 
    fetchAllJobs } from "../controller/admin.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";


const router = express.Router();

//dashboard data
router.get("/dashboard", 
    authMiddleware.verifyToken,
    authMiddleware.authorizeRole("admin"),
    dashboardData);

//retrieve users
router.get("/all-users", 
    authMiddleware.verifyToken,
    authMiddleware.authorizeRole("admin"),
    allUsers);

//fetch all jobs
router.get("/all-jobs", 
    authMiddleware.verifyToken,
    authMiddleware.authorizeRole("admin"),
    fetchAllJobs);


export default router;