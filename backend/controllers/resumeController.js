import Resume from '../models/Resume.js';
import { extractSkills, extractEducation, calculateResumeScore } from '../services/resumeParser.js';
import { suggestResumeImprovements } from '../services/openaiService.js';
import fs from 'fs';

export const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const filePath = req.file.path;
    const fileName = req.file.originalname;

    // TODO: Parse PDF and extract text with pdf-parse
    // For now, we'll use a placeholder
    const extractedText = 'Resume text will be extracted from PDF here';

    // Extract skills and education (basic implementation)
    const skills = extractSkills(extractedText);
    const education = extractEducation(extractedText);

    const parsedData = {
      education,
      skills,
      experience: [],
      certifications: [],
      summary: 'Resume summary',
      score: calculateResumeScore({ education, skills, experience: [], certifications: [] })
    };

    const resume = new Resume({
      userId: req.user.id,
      filename: fileName,
      fileUrl: `/uploads/${req.file.filename}`,
      parsedData
    });

    await resume.save();

    res.status(201).json({
      message: 'Resume uploaded successfully',
      resume
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getResumeImprovementSuggestions = async (req, res) => {
  try {
    const { resumeText } = req.body;
    if (!resumeText || resumeText.trim() === '') {
      return res.status(400).json({ message: 'resumeText is required' });
    }

    const result = await suggestResumeImprovements(resumeText);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getResume = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);
    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }
    res.json(resume);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.user.id }).sort({ uploadedAt: -1 });
    res.json(resumes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateResume = async (req, res) => {
  try {
    const { education, skills, experience, certifications } = req.body;
    const resume = await Resume.findByIdAndUpdate(
      req.params.id,
      {
        parsedData: {
          education: education || [],
          skills: skills || [],
          experience: experience || [],
          certifications: certifications || [],
          score: calculateResumeScore({ education, skills, experience, certifications })
        },
        updatedAt: Date.now()
      },
      { new: true }
    );

    res.json({ message: 'Resume updated', resume });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findByIdAndDelete(req.params.id);
    
    // Delete file if it exists
    if (resume.fileUrl) {
      const filePath = '.' + resume.fileUrl;
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    res.json({ message: 'Resume deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
