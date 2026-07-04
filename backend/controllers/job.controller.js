import Job from "../models/job.model.js";
export const PostJob = async (req, res) => {
  try {
    const {
      title,
      description,
      requirements,
      salary,
      location,
      jobType,
      position,
      companyId,
      experience,
    } = req.body;
    const userId = req.id;
    if (
      !title ||
      !description ||
      !requirements ||
      !salary ||
      !location ||
      !jobType ||
      !position ||
      !companyId ||
      !experience
    ) {
      return res
        .status(400)
        .json({ message: "All fields are required", status: false });
    }
    const job = await Job.create({
      title,
      description,
      requirements: requirements.split(","),
      salary: Number(salary),
      location,
      jobType,
      position,
      company: companyId,
      created_by: userId,
      experience: Number(experience),
    });
    res
      .status(201)
      .json({ message: "Job posted successfully", job, status: true });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error", status: false });
  }
};
export const GetAllJobs = async (req, res) => {
  try {
    const keyword = req.query.keyword || "";
    const query = {
      $or: [
        { title: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } },
        { requirements: { $regex: keyword, $options: "i" } },
        { location: { $regex: keyword, $options: "i" } },
        { jobType: { $regex: keyword, $options: "i" } },
        { position: { $regex: keyword, $options: "i" } },
      ],
    };
    const jobs = await Job.find(query)
      .populate("company")
      .sort({ createdAt: -1 });
    if (!jobs) {
      return res.status(404).json({ message: "No jobs found", status: false });
    }
    res
      .status(200)
      .json({ message: "Jobs fetched successfully", jobs, status: true });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error", status: false });
  }
};
export const GetJobById = async (req, res) => {
  try {
    const jobId = req.params.id;
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: "Job not found", status: false });
    }
    res
      .status(200)
      .json({ message: "Job fetched successfully", job, status: true });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error", status: false });
  }
};
export const getAdminJobs = async (req, res) => {
  try {
    const adminId = req.id;
    const jobs = await Job.find({ created_by: adminId });
    if (!jobs) {
      return res
        .status(404)
        .json({ message: "No jobs found for this admin", status: false });
    }
    res
      .status(200)
      .json({ message: "Admin jobs fetched successfully", jobs, status: true });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error", status: false });
  }
};
