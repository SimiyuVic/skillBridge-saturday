import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";

const EditJob = () => {

    const { id } = useParams();
    const backendLink = useSelector((state) => state.prod.link);
    const redirect = useNavigate();

    const [jobTitle, setTitle] = useState("");
    const [location, setLocation] = useState("");
    const [jobDescription,setDescription] = useState("");
    const [jobRequirements, setRequirements] = useState("");




    //fetch job details
    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const response = await axios.get(`${backendLink}/api/v1/auth/job-details/${id}`, {
                    withCredentials: true
                });

                //console.log(response?.data.jobInfo);
                setTitle(response?.data.jobInfo.jobTitle);
                setLocation(response?.data.jobInfo.location);
                setDescription(response?.data.jobInfo.jobDescription);
                setRequirements(response?.data.jobInfo.jobRequirements);

            }
            catch (error) {
                toast.error(error.response?.data.message || "Cannot fetch jobs");
            }
        }
        fetchDetails();
    }, [backendLink]);

    //edit job
    const editJob = async(e)=>{
        e.preventDefault();
        try{
            const jobData = { jobTitle, location, jobDescription, jobRequirements };

            const response = await axios.put(`${backendLink}/api/v1/employer/update-job/${id}`,jobData, {
                withCredentials: true
            });

            redirect("/employer/jobs")
            toast.success(response?.data.message);
        }
        catch(error){
            toast.error(error.response?.data.message)
        }
    }



    return (
        <div>
            <div className="card shadow-sm border-0 p-3">
                <form onSubmit={editJob}>
                    <div className="mb-3">
                        <label
                            className="form-label mb-2">
                            Job Title
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Job Title"
                            value={jobTitle}
                            onChange={(e)=>setTitle(e.target.value)}
                        />
                    </div>
                    <div className="mb-3">
                        <label
                            className="form-label mb-2">
                            Job Location
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Job Location"
                            value={location}
                            onChange={(e)=>setLocation(e.target.value)}
                        />
                    </div>
                    <div className="form-field mb-3">
                        <label className="form-label">Job Description</label>
                        <textarea
                            className="form-control"
                            rows="8"
                            value={jobDescription}
                            onChange={(e)=>setDescription(e.target.value)}
                        />
                    </div>
                    <div className="form-field mb-3">
                        <label className="form-label">Job Requirements</label>
                        <textarea
                            className="form-control"
                            rows="8"
                            value={jobRequirements}
                            onChange={(e)=>setRequirements(e.target.value)}
                        />
                    </div>
                    <div className="mb-3">
                        <button className="btn btn-primary">
                            Update Job
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default EditJob;