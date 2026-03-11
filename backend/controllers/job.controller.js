import { Job } from "../models/job.model.js";
// admin post karega job
export const postJob = async (req, res) => {
    try {
        const { title, description, salary, location, jobType, experienceLevel, position, companyId } = req.body;


        const userId = req.id;

        // 1️⃣ Check missing fields
        if (!title || !description || !salary || !location || !jobType || !experienceLevel || !position || !companyId) {
    return res.status(400).json({
        message: "Something is missing",
        success: false
    });
}

        // 2️⃣ Create Job
        const job = await Job.create({
            title,
            description,
            salary,
            location,
            jobType,
            experienceLevel,
            position ,
            company: companyId,
            created_by: userId
        });

        return res.status(201).json({
            message: "Job posted successfully",
            job,
            success: true
        });

    } catch (error) {
        console.log(error);
    }
};



export const getAllJobs = async (req, res) => {
    try {

        const keyword = req.query.keyword || "";

        const query = {
            $or: [
                { title: { $regex: keyword, $options: "i" } },
                { description: { $regex: keyword, $options: "i" } }
            ]
        }
        const jobs = await Job.find(query).populate({
            path:"company"
        }).sort({createdAt:-1})
        if (!jobs ) {
            return res.status(404).json({
                message: "No jobs found",
                success: false
            });
        }

        return res.status(200).json({
            jobs,
            success: true
        });

    } catch (error) {
        console.log(error);
    }
};

//student
export const getJobById = async (req, res) => {
    try {

        const jobId = req.params.id;

        const job = await Job.findById(jobId)
            

        if (!job) {
            return res.status(404).json({
                message: "Job not found",
                success: false
            });
        }

        return res.status(200).json({
            job,
            success: true
        });

    } catch (error) {
        console.log(error);
    }
};

//admin ne kitne job create kare hai abhi tak


export const getAdminJob = async (req, res) => {
    try {

        const adminId = req.id;

        const jobs = await Job.find({ created_by: adminId })
            

        if (!jobs ) {
            return res.status(404).json({
                message: "No jobs created yet",
                success: false
            });
        }

        return res.status(200).json({
            totalJobs: jobs.length,
            jobs,
            success: true
        });

    } catch (error) {
        console.log(error);
    }
};






