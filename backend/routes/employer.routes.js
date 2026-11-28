import express from "express";
import {
    createJob,
    deleteJob,
    editJobDetails,
    fetchJobs,
    registerEmployer
} from "../controller/employer.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();
//register
router.post("/register", registerEmployer);

//create job
router.post("/create-job",
    authMiddleware.verifyToken,
    authMiddleware.authorizeRole("employer"),
    createJob);

//fetch employer jobs
router.get("/fetch-jobs",
    authMiddleware.verifyToken,
    authMiddleware.authorizeRole("employer"),
    fetchJobs);

//update a job
router.put("/update-job/:id",
    authMiddleware.verifyToken,
    authMiddleware.authorizeRole("employer"),
    editJobDetails);

//delete job
router.delete("/delete-job/:id", 
    authMiddleware.verifyToken,
    authMiddleware.authorizeRole("employer"),
    deleteJob);

export default router;