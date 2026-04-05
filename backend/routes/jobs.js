import express from 'express';
import { verifyToken, verifyRole } from '../middleware/auth.js';
import {
  createJob,
  getAllJobs,
  getJobById,
  getMyJobs,
  updateJob,
  deleteJob,
  getRecommendedJobs,
  getJobApplicants,
  getShortlistedCandidates
} from '../controllers/jobsController.js';

const router = express.Router();

// Public routes
router.get('/all', getAllJobs);
router.get('/:id', getJobById);

// Job seeker routes
router.get('/recommended/for-me', verifyToken, verifyRole(['JOBSEEKER']), getRecommendedJobs);

// Recruiter routes
router.post('/', verifyToken, verifyRole(['RECRUITER']), createJob);
router.get('/recruiter/my-jobs', verifyToken, verifyRole(['RECRUITER']), getMyJobs);
router.put('/:id', verifyToken, verifyRole(['RECRUITER']), updateJob);
router.delete('/:id', verifyToken, verifyRole(['RECRUITER']), deleteJob);
router.get('/:id/applicants', verifyToken, verifyRole(['RECRUITER']), getJobApplicants);
router.get('/:id/shortlisted', verifyToken, verifyRole(['RECRUITER']), getShortlistedCandidates);

export default router;
