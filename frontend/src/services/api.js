// ========================================================
// FRONTEND-ONLY API SERVICE - Uses Local Storage Instead
// ========================================================
// This service uses browser local storage instead of backend API calls
// Perfect for frontend-only development and testing

import {
  authLocalService,
  resumeLocalService,
  jobLocalService,
  applicationLocalService,
  interviewLocalService
} from './localStorageService';

// ==================== AUTH API ====================
export const authAPI = {
  register: (data) => authLocalService.register(data),
  login: (data) => authLocalService.login(data),
  getProfile: () => authLocalService.getProfile(),
  updateProfile: (data) => Promise.resolve({ data })
};

// ==================== RESUME API ====================
export const resumeAPI = {
  uploadResume: (formData) => resumeLocalService.uploadResume(formData),
  getResume: (id) => resumeLocalService.getResume(id),
  getMyResumes: () => resumeLocalService.getMyResumes(),
  updateResume: (id, data) => Promise.resolve({ data }),
  deleteResume: (id) => resumeLocalService.deleteResume(id),
  getImprovementSuggestions: (resumeText) => resumeLocalService.getImprovementSuggestions(resumeText)
};

// ==================== JOB API ====================
export const jobAPI = {
  getAllJobs: () => jobLocalService.getAllJobs(),
  getJobById: (id) => jobLocalService.getJobById(id),
  createJob: (data) => jobLocalService.createJob(data),
  updateJob: (id, data) => Promise.resolve({ data }),
  deleteJob: (id) => Promise.resolve({ data: { message: 'Job deleted' } }),
  getMyJobs: () => jobLocalService.getMyJobs(),
  getRecommendedJobs: () => jobLocalService.getAllJobs(),
  getJobApplicants: (id) => jobLocalService.getJobApplicants(id),
  getShortlistedCandidates: (id) => jobLocalService.getJobApplicants(id)
};

// ==================== APPLICATION API ====================
export const applicationAPI = {
  applyJob: (data) => applicationLocalService.applyJob(data),
  getMyApplications: () => applicationLocalService.getMyApplications(),
  getApplicationById: (id) => Promise.resolve({ data: {} }),
  updateApplicationStatus: (id, data) => applicationLocalService.updateApplicationStatus(id, data),
  withdrawApplication: (id) => applicationLocalService.withdrawApplication(id)
};

// ==================== INTERVIEW API ====================
export const interviewAPI = {
  startInterview: (applicationId) => interviewLocalService.startInterview(applicationId),
  submitAnswer: (interviewId, data) => interviewLocalService.submitAnswer(interviewId, data),
  getInterviewStatus: (interviewId) => Promise.resolve({ data: { status: 'IN_PROGRESS' } }),
  getInterviewResult: (applicationId) => interviewLocalService.getInterviewResult(applicationId)
};

export default {
  authAPI,
  resumeAPI,
  jobAPI,
  applicationAPI,
  interviewAPI
};
