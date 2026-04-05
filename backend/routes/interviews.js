import express from 'express';
import { verifyToken } from '../middleware/auth.js';
import {
  startInterview,
  submitAnswer,
  getInterviewStatus,
  getInterviewResult
} from '../controllers/interviewController.js';

const router = express.Router();

router.post('/:applicationId/start', verifyToken, startInterview);
router.post('/:interviewId/answer', verifyToken, submitAnswer);
router.get('/:interviewId/status', verifyToken, getInterviewStatus);
router.get('/result/:applicationId', verifyToken, getInterviewResult);

export default router;
