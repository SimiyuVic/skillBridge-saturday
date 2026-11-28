import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import Job from "../models/job.model.js";

export const registerEmployer = async (req, res) => {
  try {
    const { fullname, email, phone, location, password } = req.body;

    //form validation
    if (!fullname || !email || !phone || !location || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields required",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    //check if user already exists
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Company with this email already exists",
      });
    }

    //check if phone already exists
    const existingPhone = await User.findOne({ phone });
    if (existingPhone) {
      return res.status(409).json({
        success: false,
        message: "Phone number already taken",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password has to be Atleast 8 characters"
      });
    }

    //hashing the password
    const hashedPassword = await bcrypt.hash(password, 12);

    //save the employer
    const employer = new User({
      fullname,
      email: normalizedEmail,
      phone,
      location,
      password: hashedPassword,
      role: "employer"
    });

    await employer.save(); //permanently save the employer data.

    return res.status(201).json({
      success: true,
      message: `Company with name ${fullname} created`,
    });
  } catch (error) {
    //console.log(error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

//create a job
export const createJob = async (req, res) => {

  const { user } = req;

  try {
    const { jobTitle, location, employmentType, jobDescription, jobRequirements, experience, deadline } = req.body;

    //form validation
    if (!jobTitle || !location || !experience || !employmentType || !jobDescription || !jobRequirements || !deadline) {
      return res.status(400).json({
        success: false,
        message: "All job fields required"
      });
    }

    const newJobPost = await Job({
      jobTitle,
      location,
      experience,
      employmentType,
      jobDescription,
      jobRequirements,
      deadline,
      companyName: user.fullname,
      employer: user._id,
      paymentStatus: "unpaid",
      isPublished: false
    });

    //permanently save the job
    await newJobPost.save();


    return res.status(201).json({
      success: true,
      message: "Job created but not Published"
    });
  }
  catch (error) {
    //console.log(error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong"
    });
  }
};

//fetch jobs created by a specific emplyer
export const fetchJobs = async (req, res) => {
  try {
    const { user } = req;

    const employerJobs = await Job.find({ employer: user._id });

    if (!employerJobs) {
      return res.status(404).json({
        success: false,
        message: "No jobs found"
      });
    }

    return res.status(200).json({
      success: true,
      employerJobs
    });
  }
  catch (error) {
    //console.log(error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong"
    });
  }
};

//update the job
export const editJobDetails = async (req, res) => {
  try {
    const { user } = req;
    const jobId = req.params.id;

    if (!jobId) {
      return res.status(404).json({
        success: false,
        message: "No job found"
      });
    }

    const { jobTitle, location, jobDescription, jobRequirements } = req.body;

    if (!jobTitle || !location || !jobDescription || !jobRequirements) {
      return res.status(400).json({
        success: false,
        message: "All job fields required"
      });
    }

    const updatedJob = await Job.findOneAndUpdate(
      {
        _id: jobId,
        employer: user._id
      },
      {
        $set: {
          jobTitle, location, jobDescription, jobRequirements
        }
      },
      {
        returnDocument: true, //after an update return the newly updated documents
        runValidators: true //
      }
    );

    if (!updatedJob) {
      return res.status(404).json({
        success: false,
        message: "Job not found or you are not authorised to update it"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Job updated successfully"
    });
  }
  catch (error) {
    //console.log(error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong"
    });
  }
};

//delete a job
export const deleteJob = async(req, res)=>{
  try{
    const { user } = req;
    const jobId = req.params.id;

    if (!jobId) {
      return res.status(404).json({
        success: false,
        message: "No job found"
      });
    }

    const runDelete = await Job.findOneAndDelete(
      {
        _id: jobId,
        employer: user._id
      }
    );

    if (!runDelete){
      return res.status(404).json({
        success: false,
        message: "No job found or you are not authorised to delete the job"
      })
    }

    return res.status(200).json({
      success: true,
      message: "Job deleted"
    });

  }
  catch(error){
    //console.log(error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong"
    })
  }
}
