import Job from '../models/Job.js';
import Application from '../models/Application.js';
import Resume from '../models/Resume.js';
import { calculateMatchScore } from '../services/matchingEngine.js';

export const createJob = async (req, res) => {
  try {
    const { title, description, requiredSkills, salary, location, jobType, experience, applicationDeadline } = req.body;

    const job = new Job({
      posterId: req.user.id,
      title,
      description,
      requiredSkills: requiredSkills || [],
      salary,
      location,
      jobType,
      experience,
      applicationDeadline: new Date(applicationDeadline)
    });

    await job.save();

    res.status(201).json({
      message: 'Job posted successfully',
      job
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ status: 'OPEN' })
      .populate('posterId', 'name company')
      .sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('posterId', 'name company');
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ posterId: req.user.id }).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );

    res.json({ message: 'Job updated', job });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteJob = async (req, res) => {
  try {
    await Job.findByIdAndDelete(req.params.id);
    res.json({ message: 'Job deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getRecommendedJobs = async (req, res) => {
  try {
    const resume = await Resume.findOne({ userId: req.user.id });
    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }

    const jobs = await Job.find({ status: 'OPEN' })
      .populate('posterId', 'name company')
      .sort({ createdAt: -1 });

    const recommendedJobs = jobs.map(job => {
      const matchScore = calculateMatchScore(job.requiredSkills, resume.parsedData.skills);
      return {
        ...job.toObject(),
        matchScore
      };
    }).filter(job => job.matchScore >= 40).sort((a, b) => b.matchScore - a.matchScore);

    res.json(recommendedJobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getJobApplicants = async (req, res) => {
  try {
    const applications = await Application.find({ jobId: req.params.id })
      .populate('userId', 'name email')
      .populate('resumeId')
      .sort({ appliedAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getShortlistedCandidates = async (req, res) => {
  try {
    const applications = await Application.find({
      jobId: req.params.id,
      status: 'SHORTLISTED'
    })
      .populate('userId', 'name email phone')
      .populate('resumeId')
      .sort({ interviewScore: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
