import Interview from '../models/Interview.js';
import Application from '../models/Application.js';
import Resume from '../models/Resume.js';
import Job from '../models/Job.js';
import { generateInterviewQuestions, evaluateAnswer } from '../services/openaiService.js';

export const startInterview = async (req, res) => {
  try {
    const { applicationId } = req.params;

    const application = await Application.findById(applicationId);
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Check if interview already exists
    let interview = await Interview.findOne({ applicationId });
    if (interview) {
      return res.json({ message: 'Interview already started', interview });
    }

    // Get job and resume details
    const job = await Job.findById(application.jobId);
    const resume = await Resume.findById(application.resumeId);

    if (!job || !resume) {
      return res.status(404).json({ message: 'Job or Resume not found' });
    }

    // Generate interview questions based on skills
    let questions = [];
    try {
      questions = await generateInterviewQuestions(
        job.requiredSkills,
        job.title
      );
    } catch (error) {
      // Fallback questions if AI service fails
      questions = [
        { question: 'Tell us about your experience with the primary technologies for this role', topic: 'General', difficulty: 'MEDIUM' },
        { question: 'What are your strongest technical skills?', topic: 'General', difficulty: 'EASY' },
        { question: 'Describe a challenging project you worked on', topic: 'Experience', difficulty: 'MEDIUM' }
      ];
    }

    // Create interview record
    interview = new Interview({
      applicationId,
      userId: application.userId,
      jobId: application.jobId,
      questions,
      status: 'IN_PROGRESS',
      startedAt: Date.now()
    });

    await interview.save();

    res.status(201).json({
      message: 'Interview started',
      interview: {
        _id: interview._id,
        questions: interview.questions.map((q, idx) => ({
          index: idx,
          question: q.question,
          topic: q.topic,
          difficulty: q.difficulty
        }))
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const submitAnswer = async (req, res) => {
  try {
    const { interviewId } = req.params;
    const { questionIndex, answer } = req.body;

    const interview = await Interview.findById(interviewId);
    if (!interview) {
      return res.status(404).json({ message: 'Interview not found' });
    }

    const question = interview.questions[questionIndex];
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    // Evaluate answer using AI
    let evaluation = { isCorrect: true, score: 75, feedback: 'Good answer' };
    try {
      evaluation = await evaluateAnswer(
        question.question,
        answer,
        question.topic
      );
    } catch (error) {
      console.error('AI evaluation error:', error);
    }

    // Store answer
    interview.answers.push({
      questionIndex,
      answer,
      isCorrect: evaluation.isCorrect,
      feedback: evaluation.feedback,
      score: evaluation.score
    });

    // Check if all answers submitted
    if (interview.answers.length === interview.questions.length) {
      const totalScore = Math.round(
        interview.answers.reduce((sum, a) => sum + (a.score || 0), 0) / interview.answers.length
      );

      interview.totalScore = totalScore;
      interview.status = 'COMPLETED';
      interview.completedAt = Date.now();

      // Update application status based on score
      const application = await Application.findById(interview.applicationId);
      if (totalScore >= 80) {
        application.status = 'SHORTLISTED';
      } else {
        application.status = 'REJECTED';
        application.rejectionReason = `Interview score: ${totalScore}%. Minimum required: 80%`;
      }
      application.interviewId = interview._id;
      await application.save();
    }

    await interview.save();

    res.json({
      message: 'Answer evaluated',
      evaluation,
      interviewCompleted: interview.status === 'COMPLETED',
      totalScore: interview.totalScore
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getInterviewStatus = async (req, res) => {
  try {
    const { interviewId } = req.params;

    const interview = await Interview.findById(interviewId);
    if (!interview) {
      return res.status(404).json({ message: 'Interview not found' });
    }

    res.json({
      status: interview.status,
      completedQuestions: interview.answers.length,
      totalQuestions: interview.questions.length,
      totalScore: interview.totalScore,
      feedback: interview.overallFeedback
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getInterviewResult = async (req, res) => {
  try {
    const { applicationId } = req.params;

    const interview = await Interview.findOne({ applicationId });
    if (!interview) {
      return res.status(404).json({ message: 'Interview not found' });
    }

    const application = await Application.findById(applicationId);

    res.json({
      score: interview.totalScore,
      status: interview.status,
      answers: interview.answers,
      feedback: interview.overallFeedback,
      applicationStatus: application.status,
      rejectionReason: application.rejectionReason
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
