import express from 'express';
import multer from 'multer';
import { verifyToken } from '../middleware/auth.js';
import {
  uploadResume,
  getResume,
  getMyResumes,
  updateResume,
  deleteResume,
  getResumeImprovementSuggestions
} from '../controllers/resumeController.js';

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({ storage });

router.post('/upload', verifyToken, upload.single('resume'), uploadResume);
router.post('/suggestions', verifyToken, getResumeImprovementSuggestions);
router.get('/:id', verifyToken, getResume);
router.get('/my-resumes/all', verifyToken, getMyResumes);
router.put('/:id', verifyToken, updateResume);
router.delete('/:id', verifyToken, deleteResume);

export default router;
