import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Job from "../models/job.model.js";

//loging in all users
export const loginUsers = async (req, res) => {
    try {

        const { email, password } = req.body;
        //form validation
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are Required"
            });
        }

        const normalizedEmail = email.toLowerCase().trim();
        //find is user exists in db
        const user = await User.findOne({ email: normalizedEmail }).select("+password");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid Credentials"
            });
        }
        //check if password is correct
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid Credentials"
            });
        }

        //create token
        const token = jwt.sign({
            id: user._id,
            role: user.role
        },
            process.env.JWT_SECRET,
            {
                expiresIn: "2d"
            });
        //create a cookie
        res.cookie("sBridgeSaturday", token, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            path: "/",
            maxAge: 2 * 24 * 60 * 60 * 1000
        });

        return res.status(200).json({
            success: true,
            message: `Welcome back ${user.fullname}`,
            user: user.role
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

//check cookie
export const checkCookie = async (req, res) => {
    try {
        const token = req.cookies.sBridgeSaturday;
        if (token) {
            return res.status(200).json({
                message: true
            });
        }
        return res.status(200).json({
            message: false
        });

    } catch (error) {
        //console.log(error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

//fetch user details
export const fetchUserDetails = async (req, res) => {
    try {
        const { user } = req;
        return res.status(200).json({
            success: true,
            user
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

//logout user
export const logoutUser = async (req, res) => {
    try {
        res.clearCookie("sBridgeSaturday", {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            path: "/",
        });

        return res.status(200).json({
            success: true,
            message: "You have been Logged out"
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

//uploading profile pics nd logos
export const changeAvatar = async (req, res) => {
    try {
        const { user } = req;

        const { file } = req; 

        if(!file){
            return res.status(400).json({
                success: false,
                message: "No images selected"
            });
        }
        
        user.avatar = file.path;

        await user.save();

        return res.status(201).json({
            success: true,
            message: "Avatar Uploaded Successfully"
        });
    }
    catch (error) {
        //console.log(error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }
};

//fetch job details
export const jobDetails = async(req, res)=>{
    try{
        const jobId = req.params.id;

        if(!jobId){
            return res.status(404).json({
                success: false,
                message: "No job found"
            });
        }

        const jobInfo = await Job.findById(jobId);

        if(!jobInfo){
            return res.status(404).json({
                success: false,
                message: "No job found"
            });
        }

        return res.status(200).json({
            success: true,
            jobInfo
        });
    }
    catch(error){
        //console.log(error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
}