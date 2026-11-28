import express from "express";
import { 
    changeAvatar,
    checkCookie, 
    fetchUserDetails, 
    jobDetails, 
    loginUsers, 
    logoutUser} from "../controller/auth.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import upload from "../middleware/images.middleware.js";

const router = express.Router();

//login users
router.post("/login", loginUsers);

//check cookie
router.get("/check-cookie", checkCookie);

//fetch user details
router.get("/user-details", 
    authMiddleware.verifyToken,
    fetchUserDetails);

//log out
router.post("/logout", logoutUser);

//change avatar
router.patch("/change-avatar", 
    authMiddleware.verifyToken,
    upload.single("profile"),
    changeAvatar);

//fetcj job details
router.get("/job-details/:id", jobDetails);

export default router;