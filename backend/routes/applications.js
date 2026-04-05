import express from 'express';
import { verifyToken } from '../middleware/auth.js';
import {
  applyJob,
  getMyApplications,
  getApplicationById,
  updateApplicationStatus,
  withdrawApplication
} from '../controllers/applicationsController.js';

const router = express.Router();

router.post('/', verifyToken, applyJob);
router.get('/my-applications/all', verifyToken, getMyApplications);
router.get('/:id', verifyToken, getApplicationById);
router.put('/:id/status', verifyToken, updateApplicationStatus);
router.delete('/:id/withdraw', verifyToken, withdrawApplication);

export default router;
