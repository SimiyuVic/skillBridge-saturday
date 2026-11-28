import Job from "../models/job.model.js";
import User from "../models/user.model.js";


//count of all data
export const dashboardData = async (req, res) => {
    try {
        //counting number of employers
        const employerCount = await User.countDocuments({ role: "employer" });

        if (!employerCount) {
            return res.status(404).json({
                success: false,
                message: "No employers found"
            });
        }

        //counting number of jobseekers
        const seekerCount = await User.countDocuments({ role: "jobseeker" });

        if (!seekerCount) {
            return res.status(404).json({
                success: false,
                message: "No jobseekers found"
            });
        }

        //counting number of jobs
        const jobCount = await Job.countDocuments();

        if (!jobCount) {
            return res.status(404).json({
                success: false,
                message: "No jobs found"
            });
        }


        return res.status(200).json({
            success: true,
            employerCount, //number of employers
            seekerCount, //number of jobseekers
            jobCount //number of all jobs
        })
    }
    catch (error) {
        //console.log(error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

//fetching user (employer and jobseeker) details
export const allUsers = async (req, res) => {
    try {
        //fetch all employers
        const employerData = await User.find({ role: "employer" });

        if (!employerData) {
            return res.status(404).json({
                success: false,
                message: "No employers found"
            })
        }

        //fetch all jobseekerss
        const jobSeeker = await User.find({ role: "jobseeker" });

        if (!jobSeeker) {
            return res.status(404).json({
                success: false,
                message: "No employers found"
            })
        }


        return res.status(200).json({
            success: true,
            employerData, //contains all employers
            jobSeeker, //contains job seekers
        })
    }
    catch (error) {
        //console.log(error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

//fetch all jobs
export const fetchAllJobs = async (req, res) => {
    try {
        const allJobs = await Job.find();

        if (!allJobs) {
            return res.status(404).json({
                success: false,
                message: "No jobs found"
            });
        }

        return res.status(200).json({
            success: true,
            allJobs
        });
    } catch (error) {
        //console.log(error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};
