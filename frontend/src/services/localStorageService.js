// Local Storage Service - Replaces all backend API calls with local storage operations
// All data is persisted in browser local storage for demonstration

// Helper to generate unique ID
const generateId = () => Math.random().toString(36).substr(2, 9);

// ==================== INITIALIZATION ====================
const initializeDataStore = () => {
  const existingData = localStorage.getItem('aiResumeAnalyzerDB');
  if (!existingData) {
    const initialData = {
      users: [
        {
          _id: generateId(),
          name: 'John Seeker',
          email: 'seeker@example.com',
          password: 'password123', // In real app, this would be hashed
          role: 'JOBSEEKER'
        },
        {
          _id: generateId(),
          name: 'Jane Recruiter',
          email: 'recruiter@example.com',
          password: 'password123', // In real app, this would be hashed
          role: 'RECRUITER',
          company: 'Tech Corp',
          designation: 'HR Manager'
        }
      ],
      jobs: [
        {
          _id: generateId(),
          title: 'Senior React Developer',
          company: 'Tech Corp',
          recruiter: 'jane@example.com',
          salary: '80000-120000',
          location: 'San Francisco, CA',
          jobType: 'FULL_TIME',
          experience: '3-5 years',
          description: 'We are looking for an experienced React developer to join our team.',
          requiredSkills: ['React', 'JavaScript', 'Node.js', 'MongoDB'],
          deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          status: 'OPEN',
          createdAt: new Date().toISOString()
        },
        {
          _id: generateId(),
          title: 'Frontend Engineer',
          company: 'Web Solutions',
          recruiter: 'recruiter@example.com',
          salary: '70000-100000',
          location: 'New York, NY',
          jobType: 'FULL_TIME',
          experience: '2-4 years',
          description: 'Looking for a talented frontend engineer with modern web technologies.',
          requiredSkills: ['React', 'TypeScript', 'CSS', 'REST APIs'],
          deadline: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          status: 'OPEN',
          createdAt: new Date().toISOString()
        }
      ],
      resumes: [
        {
          _id: generateId(),
          userId: 'seeker@example.com',
          fileName: 'John_Resume.pdf',
          skills: ['React', 'JavaScript', 'Node.js', 'MongoDB', 'CSS'],
          qualityScore: 85,
          suggestions: [
            'Add more specific project examples',
            'Include quantifiable achievements',
            'Highlight leadership experience'
          ],
          uploadedAt: new Date().toISOString(),
          content: 'Sample resume content'
        }
      ],
      applications: [
        {
          _id: generateId(),
          jobId: null, // Will be set dynamically
          userId: 'seeker@example.com',
          resumeId: null, // Will be set dynamically
          matchScore: 85,
          status: 'APPLIED',
          appliedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          feedback: null
        }
      ]
    };
    localStorage.setItem('aiResumeAnalyzerDB', JSON.stringify(initialData));
  }
};

// Helper to get the database
const getDB = () => {
  const data = localStorage.getItem('aiResumeAnalyzerDB');
  return data ? JSON.parse(data) : {};
};

// Helper to save the database
const saveDB = (db) => {
  localStorage.setItem('aiResumeAnalyzerDB', JSON.stringify(db));
};

// ==================== AUTH OPERATIONS ====================
export const authLocalService = {
  register: async (data) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const db = getDB();
          
          // Check if user already exists
          if (db.users.some(u => u.email === data.email)) {
            reject({ response: { data: { message: 'Email already registered' } } });
            return;
          }

          // Create new user
          const newUser = {
            _id: generateId(),
            name: data.name,
            email: data.email,
            password: data.password,
            role: data.role,
            ...(data.role === 'RECRUITER' && {
              company: data.company,
              designation: data.designation
            })
          };

          db.users.push(newUser);
          saveDB(db);

          // Generate fake token
          const token = 'local_token_' + generateId();

          resolve({
            data: {
              user: {
                _id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role,
                ...(newUser.company && { company: newUser.company }),
                ...(newUser.designation && { designation: newUser.designation })
              },
              token
            }
          });
        } catch (error) {
          reject(error);
        }
      }, 500);
    });
  },

  login: async (data) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const db = getDB();
          const user = db.users.find(u => u.email === data.email);

          if (!user || user.password !== data.password) {
            reject({ response: { data: { message: 'Invalid email or password' } } });
            return;
          }

          // Generate fake token
          const token = 'local_token_' + generateId();

          resolve({
            data: {
              user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                ...(user.company && { company: user.company }),
                ...(user.designation && { designation: user.designation })
              },
              token
            }
          });
        } catch (error) {
          reject(error);
        }
      }, 500);
    });
  },

  getProfile: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        resolve({ data: user });
      }, 300);
    });
  }
};

// ==================== RESUME OPERATIONS ====================
export const resumeLocalService = {
  uploadResume: async (formData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const db = getDB();
          const user = JSON.parse(localStorage.getItem('user') || '{}');
          const file = formData.get('file');

          if (!file) {
            reject({ response: { data: { message: 'No file provided' } } });
            return;
          }

          // Simulate file reading and parsing
          const newResume = {
            _id: generateId(),
            userId: user.email,
            fileName: file.name,
            skills: ['React', 'JavaScript', 'CSS', 'Node.js', 'MongoDB'],
            qualityScore: 85,
            suggestions: [
              'Add more specific project examples',
              'Include quantifiable achievements',
              'Highlight leadership experience'
            ],
            uploadedAt: new Date().toISOString(),
            content: 'Resume content extracted from uploaded file'
          };

          db.resumes.push(newResume);
          saveDB(db);

          resolve({
            data: {
              ...newResume,
              message: 'Resume uploaded successfully'
            }
          });
        } catch (error) {
          reject(error);
        }
      }, 800);
    });
  },

  getMyResumes: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const db = getDB();
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        const resumes = db.resumes.filter(r => r.userId === user.email);
        resolve({ data: resumes });
      }, 300);
    });
  },

  getResume: async (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const db = getDB();
        const resume = db.resumes.find(r => r._id === id);
        if (!resume) {
          reject({ response: { data: { message: 'Resume not found' } } });
          return;
        }
        resolve({ data: resume });
      }, 300);
    });
  },

  deleteResume: async (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const db = getDB();
          const index = db.resumes.findIndex(r => r._id === id);
          if (index === -1) {
            reject({ response: { data: { message: 'Resume not found' } } });
            return;
          }
          db.resumes.splice(index, 1);
          saveDB(db);
          resolve({ data: { message: 'Resume deleted' } });
        } catch (error) {
          reject(error);
        }
      }, 300);
    });
  },

  getImprovementSuggestions: async (resumeText) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: {
            suggestions: [
              'Quantify achievements with specific numbers',
              'Add certifications and training',
              'Use action verbs in job descriptions',
              'Include measurable results'
            ]
          }
        });
      }, 500);
    });
  }
};

// ==================== JOB OPERATIONS ====================
export const jobLocalService = {
  getAllJobs: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const db = getDB();
        const openJobs = db.jobs.filter(j => j.status === 'OPEN');
        resolve({ data: openJobs });
      }, 300);
    });
  },

  getJobById: async (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const db = getDB();
        const job = db.jobs.find(j => j._id === id);
        if (!job) {
          reject({ response: { data: { message: 'Job not found' } } });
          return;
        }
        resolve({ data: job });
      }, 300);
    });
  },

  createJob: async (data) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const db = getDB();
          const user = JSON.parse(localStorage.getItem('user') || '{}');

          const newJob = {
            _id: generateId(),
            ...data,
            recruiter: user.email,
            status: 'OPEN',
            createdAt: new Date().toISOString()
          };

          db.jobs.push(newJob);
          saveDB(db);

          resolve({ data: newJob });
        } catch (error) {
          reject(error);
        }
      }, 500);
    });
  },

  getMyJobs: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const db = getDB();
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        const myJobs = db.jobs.filter(j => j.recruiter === user.email);
        resolve({ data: myJobs });
      }, 300);
    });
  },

  getJobApplicants: async (jobId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const db = getDB();
        const applicants = db.applications.filter(a => a.jobId === jobId);
        const enriched = applicants.map(app => ({
          ...app,
          jobTitle: db.jobs.find(j => j._id === jobId)?.title
        }));
        resolve({ data: enriched });
      }, 300);
    });
  }
};

// ==================== APPLICATION OPERATIONS ====================
export const applicationLocalService = {
  applyJob: async (data) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const db = getDB();
          const user = JSON.parse(localStorage.getItem('user') || '{}');

          // Calculate match score
          const job = db.jobs.find(j => j._id === data.jobId);
          const resume = db.resumes.find(r => r._id === data.resumeId);

          if (!job || !resume) {
            reject({ response: { data: { message: 'Job or Resume not found' } } });
            return;
          }

          // Check if already applied
          const alreadyApplied = db.applications.some(
            a => a.jobId === data.jobId && a.userId === user.email
          );

          if (alreadyApplied) {
            reject({ response: { data: { message: 'Already applied to this job' } } });
            return;
          }

          // Calculate match score
          const matchScore = calculateMatchScore(job.requiredSkills, resume.skills);

          const newApplication = {
            _id: generateId(),
            jobId: data.jobId,
            userId: user.email,
            resumeId: data.resumeId,
            matchScore,
            status: 'APPLIED',
            appliedAt: new Date().toISOString(),
            feedback: null
          };

          db.applications.push(newApplication);
          saveDB(db);

          resolve({ data: newApplication });
        } catch (error) {
          reject(error);
        }
      }, 600);
    });
  },

  getMyApplications: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const db = getDB();
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        const userApplications = db.applications.filter(a => a.userId === user.email);

        // Enrich with job and resume data
        const enriched = userApplications.map(app => ({
          ...app,
          jobId: db.jobs.find(j => j._id === app.jobId),
          resumeId: db.resumes.find(r => r._id === app.resumeId)
        }));

        resolve({ data: enriched });
      }, 300);
    });
  },

  updateApplicationStatus: async (id, data) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const db = getDB();
          const app = db.applications.find(a => a._id === id);

          if (!app) {
            reject({ response: { data: { message: 'Application not found' } } });
            return;
          }

          app.status = data.status;
          app.feedback = data.feedback || null;
          saveDB(db);

          resolve({ data: app });
        } catch (error) {
          reject(error);
        }
      }, 300);
    });
  },

  withdrawApplication: async (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const db = getDB();
          const index = db.applications.findIndex(a => a._id === id);

          if (index === -1) {
            reject({ response: { data: { message: 'Application not found' } } });
            return;
          }

          db.applications.splice(index, 1);
          saveDB(db);

          resolve({ data: { message: 'Application withdrawn' } });
        } catch (error) {
          reject(error);
        }
      }, 300);
    });
  }
};

// ==================== INTERVIEW OPERATIONS ====================
export const interviewLocalService = {
  startInterview: async (applicationId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const interview = {
          _id: generateId(),
          applicationId,
          status: 'IN_PROGRESS',
          questions: [
            'What is React and why do we use it?',
            'Explain state and props',
            'What are React hooks?',
            'How do you handle forms in React?'
          ],
          answers: [],
          startedAt: new Date().toISOString()
        };
        localStorage.setItem(`interview_${applicationId}`, JSON.stringify(interview));
        resolve({ data: interview });
      }, 500);
    });
  },

  submitAnswer: async (interviewId, data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const interview = JSON.parse(localStorage.getItem(`interview_${data.applicationId}`) || '{}');
        interview.answers.push({
          questionIndex: data.questionIndex,
          answer: data.answer,
          timestamp: new Date().toISOString()
        });
        localStorage.setItem(`interview_${data.applicationId}`, JSON.stringify(interview));
        resolve({ data: { message: 'Answer submitted' } });
      }, 300);
    });
  },

  getInterviewResult: async (applicationId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: {
            score: 75,
            result: 'PASSED',
            feedback: 'Good understanding of React fundamentals'
          }
        });
      }, 300);
    });
  }
};

// ==================== HELPER FUNCTIONS ====================
const calculateMatchScore = (requiredSkills, resumeSkills) => {
  if (!requiredSkills || requiredSkills.length === 0) return 50;
  if (!resumeSkills || resumeSkills.length === 0) return 20;

  const matched = requiredSkills.filter(skill =>
    resumeSkills.some(rSkill =>
      rSkill.toLowerCase().includes(skill.toLowerCase()) ||
      skill.toLowerCase().includes(rSkill.toLowerCase())
    )
  ).length;

  return Math.round((matched / requiredSkills.length) * 100);
};

// Initialize database on module load
initializeDataStore();

export default {
  authLocalService,
  resumeLocalService,
  jobLocalService,
  applicationLocalService,
  interviewLocalService
};
