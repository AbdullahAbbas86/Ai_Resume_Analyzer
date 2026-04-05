import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import ResumeChatbot from '../components/ResumeChatbot';

export default function JobSeekerDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('upload');
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [uploadedResume, setUploadedResume] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [suggestedJobs, setSuggestedJobs] = useState([]);
  const [showSuggestedJobs, setShowSuggestedJobs] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Load data from localStorage on mount
  useEffect(() => {
    // Load resume specific to current user
    const userResumes = JSON.parse(localStorage.getItem('userResumes') || '{}');
    const currentUserResume = user?.email ? userResumes[user.email] : null;
    setUploadedResume(currentUserResume || null);
    setShowSuggestedJobs(false);
    
    // Load all jobs from all recruiters
    const recruiterJobsData = JSON.parse(localStorage.getItem('recruiterJobsData') || '{}');
    const allJobs = Object.values(recruiterJobsData).flat();
    setJobs(allJobs);
    
    const storedApplications = JSON.parse(localStorage.getItem('jobApplicants') || '[]');
    
    setApplications(storedApplications.filter(a => a.candidateEmail === user?.email));
  }, [user]);

  // Generate suggested jobs based on resume skills
  const generateSuggestedJobs = () => {
    if (!uploadedResume || !uploadedResume.skills) return [];
    
    const resumeSkills = uploadedResume.skills.map(s => s.toLowerCase());
    
    const scoredJobs = jobs.map(job => {
      const jobText = (job.description + ' ' + job.title).toLowerCase().split(/[\s,]+/);
      const matchCount = resumeSkills.filter(skill => 
        jobText.some(kw => kw.includes(skill) || skill.includes(kw))
      ).length;
      
      return { ...job, matchScore: Math.min(100, matchCount * 15) };
    });
    
    return scoredJobs.filter(j => j.matchScore > 0).sort((a, b) => b.matchScore - a.matchScore).slice(0, 5);
  };

  // Resume Upload Handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && (droppedFile.type === 'application/pdf' || droppedFile.type === 'application/msword')) {
      setFile(droppedFile);
      setMessage('');
    } else {
      setMessage('❌ Please drop a valid PDF or Word document');
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && (selectedFile.type === 'application/pdf' || selectedFile.type === 'application/msword')) {
      setFile(selectedFile);
      setMessage('');
    } else {
      setMessage('❌ Please select a valid PDF or Word document');
      setFile(null);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setMessage('Please select a PDF or Word file');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      // Simulate analysis with mock data
      const mockResume = {
        fileName: file.name,
        fileSize: (file.size / 1024 / 1024).toFixed(2) + ' MB',
        uploadedAt: new Date().toLocaleDateString(),
        qualityScore: 78,
        skills: ['React', 'JavaScript', 'Node.js', 'MongoDB', 'Python', 'CSS', 'HTML', 'Git'],
        suggestions: [
          'Add more quantifiable achievements and metrics',
          'Include links to your portfolio or GitHub',
          'Highlight your strongest projects',
          'Use action verbs to describe your experience'
        ],
        strengths: [
          'Clear professional experience',
          'Good technical skills listed',
          'Well-organized format'
        ],
        improvements: [
          'Add quantifiable achievements',
          'Include more recent projects',
          'Highlight achievements with metrics'
        ]
      };

      setUploadedResume(mockResume);
      // Store resume with user email as key
      const userResumes = JSON.parse(localStorage.getItem('userResumes') || '{}');
      userResumes[user?.email] = mockResume;
      localStorage.setItem('userResumes', JSON.stringify(userResumes));
      setMessage('Resume uploaded and analyzed successfully!');
      setFile(null);
      setActiveTab('analyze');
    } catch (err) {
      setMessage('❌ Failed to upload resume');
    } finally {
      setLoading(false);
    }
  };

  // Apply for Job
  const handleApplyForJob = (job) => {
    if (!uploadedResume) {
      setMessage('Please upload your resume first');
      return;
    }

    if (applications.some(a => a.jobId === job.id)) {
      setMessage('You have already applied for this job');
      return;
    }

    const newApplication = {
      id: 'app-' + Date.now(),
      candidateName: user?.name,
      candidateEmail: user?.email,
      jobId: job.id,
      jobTitle: job.title,
      status: 'PENDING',
      appliedDate: new Date().toLocaleDateString()
    };

    const allApplications = JSON.parse(localStorage.getItem('jobApplicants') || '[]');
    const updatedApplications = [...allApplications, newApplication];
    localStorage.setItem('jobApplicants', JSON.stringify(updatedApplications));
    setApplications(updatedApplications.filter(a => a.candidateEmail === user?.email));
    
    setMessage(`Successfully applied for ${job.title}!`);
  };

  // Cancel Application
  const handleCancelApplication = (appId, jobTitle) => {
    const allApplications = JSON.parse(localStorage.getItem('jobApplicants') || '[]');
    const updatedApplications = allApplications.filter(a => a.id !== appId);
    localStorage.setItem('jobApplicants', JSON.stringify(updatedApplications));
    setApplications(updatedApplications.filter(a => a.candidateEmail === user?.email));
    
    setMessage(`Application for ${jobTitle} has been cancelled.`);
    
    // Switch to Browse Jobs tab to show the job with Apply Now button visible
    setTimeout(() => {
      setActiveTab('jobs');
    }, 500);
  };

  // Show Suggested Jobs
  const handleShowSuggestedJobs = () => {
    const suggested = generateSuggestedJobs();
    setSuggestedJobs(suggested);
    setShowSuggestedJobs(true);
    setSearchQuery('');
    setActiveTab('jobs');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold">Job Seeker Dashboard</h1>
              <p className="text-blue-100">Upload, analyze, and apply for jobs</p>
            </div>
          </div>
          <p className="text-blue-100 mt-4">Welcome, {user?.name}!</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-4 justify-between items-center overflow-x-auto">
            <div className="flex gap-4">
              <button
                onClick={() => setActiveTab('upload')}
                className={`px-6 py-4 font-semibold transition-colors border-b-4 whitespace-nowrap ${
                  activeTab === 'upload'
                    ? 'text-blue-600 border-blue-600'
                    : 'text-gray-600 border-transparent hover:text-gray-900'
                }`}
              >
                Upload Resume
              </button>
              {uploadedResume && (
                <>
                  <button
                    onClick={() => setActiveTab('analyze')}
                    className={`px-6 py-4 font-semibold transition-colors border-b-4 whitespace-nowrap ${
                      activeTab === 'analyze'
                        ? 'text-purple-600 border-purple-600'
                        : 'text-gray-600 border-transparent hover:text-gray-900'
                    }`}
                  >
                    Analyze Resume
                  </button>
                  <button
                    onClick={() => {
                      const suggested = generateSuggestedJobs();
                      setSuggestedJobs(suggested);
                      setShowSuggestedJobs(true);
                      setActiveTab('jobs');
                    }}
                    className={`px-6 py-4 font-semibold transition-colors border-b-4 whitespace-nowrap ${
                      activeTab === 'jobs' && showSuggestedJobs
                        ? 'text-green-600 border-green-600'
                        : 'text-gray-600 border-transparent hover:text-gray-900'
                    }`}
                  >
                    Suggested Jobs
                  </button>
                </>
              )}
              <button
                onClick={() => {
                  setShowSuggestedJobs(false);
                  setActiveTab('jobs');
                }}
                className={`px-6 py-4 font-semibold transition-colors border-b-4 whitespace-nowrap ${
                  activeTab === 'jobs' && !showSuggestedJobs
                    ? 'text-indigo-600 border-indigo-600'
                    : 'text-gray-600 border-transparent hover:text-gray-900'
                }`}
              >
                Browse Jobs
              </button>
              <button
                onClick={() => setActiveTab('applications')}
                className={`px-6 py-4 font-semibold transition-colors border-b-4 whitespace-nowrap ${
                  activeTab === 'applications'
                    ? 'text-orange-600 border-orange-600'
                    : 'text-gray-600 border-transparent hover:text-gray-900'
                }`}
              >
                My Applications
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Messages */}
        {message && (
          <div className={`mb-8 p-4 rounded-lg text-center font-semibold ${
            message.includes('successfully') || message.includes('Successfully')
              ? 'bg-green-100 text-green-700 border border-green-300'
              : 'bg-red-100 text-red-700 border border-red-300'
          }`}>
            {message}
          </div>
        )}

        {/* Upload Resume Tab */}
        {activeTab === 'upload' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6">
                  <h2 className="text-2xl font-bold text-white mb-2">Upload Your Resume</h2>
                  <p className="text-blue-100">Get detailed analysis and job recommendations</p>
                </div>

                <div className="p-8">
                  <form onSubmit={handleUpload} className="space-y-6">
                    <div
                      onDragEnter={handleDrag}
                      onDragLeave={handleDrag}
                      onDragOver={handleDrag}
                      onDrop={handleDrop}
                      className={`border-3 border-dashed rounded-xl p-12 text-center transition-all ${
                        dragActive
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-300 bg-gray-50 hover:border-blue-400'
                      }`}
                    >
                      <input
                        type="file"
                        onChange={handleFileChange}
                        id="resume-input"
                        className="hidden"
                        disabled={loading}
                      />

                      <label htmlFor="resume-input" className="cursor-pointer block">
                        <p className="text-xl font-semibold text-gray-900 mb-1">
                          Drag and drop your resume
                        </p>
                        <p className="text-gray-600 mb-3">or click to browse</p>
                        <p className="text-xs text-gray-500">PDF or Word documents • Max 10MB</p>
                      </label>
                    </div>

                    {file && (
                      <div className="bg-green-50 border border-green-300 rounded-lg p-4">
                        <div className="flex items-center space-x-3">
                          <div className="flex-1">
                            <p className="font-semibold text-green-900">{file.name}</p>
                            <p className="text-sm text-green-700">
                              {(file.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setFile(null)}
                            className="text-red-600 hover:text-red-700 font-semibold"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    )}

                    {file && (
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-400 text-white font-semibold rounded-lg transition-all duration-200 shadow-md hover:shadow-lg disabled:cursor-not-allowed"
                      >
                        {loading ? 'Analyzing Resume...' : 'Upload & Analyze Resume'}
                      </button>
                    )}
                  </form>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-4">
              <div className="bg-white rounded-xl shadow p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">What We Analyze</h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start space-x-2">
                    <span className="text-blue-600 font-bold">+</span>
                    <span className="text-gray-700"><strong>Skills Extraction</strong> - Identifies your technical skills</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-blue-600 font-bold">+</span>
                    <span className="text-gray-700"><strong>Quality Score</strong> - Rates your resume 0-100</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-blue-600 font-bold">+</span>
                    <span className="text-gray-700"><strong>Suggestions</strong> - Tips to improve your resume</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-blue-600 font-bold">+</span>
                    <span className="text-gray-700"><strong>Recommended Jobs</strong> - Find matching positions</span>
                  </li>
                </ul>
              </div>

              {uploadedResume && (
                <div className="bg-green-50 border border-green-300 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-green-900 mb-4">Analysis Results</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-green-700">Quality Score</p>
                      <p className="text-3xl font-bold text-green-600">{uploadedResume.qualityScore}/100</p>
                    </div>
                    <div>
                      <p className="text-sm text-green-700 mb-2">Top Skills</p>
                      <div className="flex flex-wrap gap-2">
                        {uploadedResume.skills?.slice(0, 3).map((skill, idx) => (
                          <span key={idx} className="px-2 py-1 bg-green-200 text-green-800 rounded text-xs font-semibold">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Analyze Tab */}
        {activeTab === 'analyze' && uploadedResume && (
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-200">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Resume Analysis</h2>
            
            <div className="bg-white rounded-xl p-6 mb-6 shadow-sm border border-blue-100">
              <h3 className="text-lg font-semibold text-gray-700 mb-3">Overall Quality Score</h3>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="relative w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-green-400 to-green-500 transition-all duration-700"
                      style={{ width: `${uploadedResume.qualityScore}%` }}
                    ></div>
                  </div>
                </div>
                <span className="text-4xl font-bold text-green-600">{uploadedResume.qualityScore}/100</span>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 mb-6 shadow-sm border border-indigo-100">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Extracted Skills</h3>
              <div className="flex flex-wrap gap-2">
                {uploadedResume.skills?.map((skill, idx) => (
                  <span 
                    key={idx}
                    className="px-4 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 border border-indigo-300 text-indigo-700 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-green-100">
                <h3 className="text-lg font-semibold text-green-700 mb-4">Strengths</h3>
                <ul className="space-y-2">
                  {uploadedResume.strengths?.map((strength, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-green-500 mt-1 font-bold">+</span>
                      <span className="text-gray-700">{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm border border-orange-100">
                <h3 className="text-lg font-semibold text-orange-700 mb-4">Areas to Improve</h3>
                <ul className="space-y-2">
                  {uploadedResume.improvements?.map((improvement, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-orange-500 mt-1 font-bold">-</span>
                      <span className="text-gray-700">{improvement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Suggested Jobs Section */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-indigo-100">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Job Recommendations</h3>
              <p className="text-gray-600 mb-6 text-lg">Based on your skills and education, we found relevant job opportunities that match your profile. Click below to explore positions where your qualifications stand out.</p>
              <button
                onClick={handleShowSuggestedJobs}
                className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-lg transition-all shadow-md hover:shadow-lg text-lg"
              >
                View Suggested Jobs
              </button>
            </div>
          </div>
        )}

        {/* Available Jobs Tab */}
        {activeTab === 'jobs' && (
          <div>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900">{showSuggestedJobs ? 'Suggested Jobs' : 'Available Jobs'}</h2>
              {showSuggestedJobs && (
                <button
                  onClick={() => {
                    setShowSuggestedJobs(false);
                    setSearchQuery('');
                  }}
                  className="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white font-semibold rounded-lg transition"
                >
                  View All Jobs
                </button>
              )}
            </div>
            {showSuggestedJobs && (
              <p className="text-gray-600 mb-8 text-lg">These positions match your skills and qualifications based on your resume analysis.</p>
            )}

            {!showSuggestedJobs && (
              <div className="mb-6">
                <input
                  type="text"
                  placeholder="Search jobs by title, company, or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            )}

            {(showSuggestedJobs ? suggestedJobs : jobs.filter(job => {
              const query = searchQuery.toLowerCase();
              return (
                job.title.toLowerCase().includes(query) ||
                job.company.toLowerCase().includes(query) ||
                job.location.toLowerCase().includes(query) ||
                job.description.toLowerCase().includes(query)
              );
            })).length === 0 ? (
              <div className="bg-white rounded-lg shadow p-12 text-center">
                <p className="text-gray-600 text-lg">
                  {showSuggestedJobs 
                    ? 'No matching jobs found' 
                    : searchQuery ? 'No jobs match your search' : 'No jobs posted yet'}
                </p>
              </div>
            ) : (
              <div className="grid gap-6">
                {(showSuggestedJobs ? suggestedJobs : jobs.filter(job => {
                  const query = searchQuery.toLowerCase();
                  return (
                    job.title.toLowerCase().includes(query) ||
                    job.company.toLowerCase().includes(query) ||
                    job.location.toLowerCase().includes(query) ||
                    job.description.toLowerCase().includes(query)
                  );
                })).map(job => (
                  <div key={job.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-900">{job.title}</h3>
                        <p className="text-gray-600 text-lg">{job.company}</p>
                        {showSuggestedJobs && job.matchScore && (
                          <p className="text-sm text-indigo-600 font-semibold mt-2">Match Score: {job.matchScore}%</p>
                        )}
                      </div>
                      <div className="flex gap-2 items-start">
                        {applications.some(a => a.jobId === job.id) ? (
                          <>
                            <span className="px-4 py-2 rounded-lg font-semibold text-sm bg-green-100 text-green-700">
                              Applied
                            </span>
                            <button
                              onClick={() => {
                                const appToCancel = applications.find(a => a.jobId === job.id);
                                if (appToCancel) {
                                  handleCancelApplication(appToCancel.id, job.title);
                                }
                              }}
                              className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg font-semibold transition text-sm"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={() => handleApplyForJob(job)}
                            className="px-6 py-2 rounded-lg font-semibold transition bg-blue-600 hover:bg-blue-700 text-white"
                          >
                            Apply Now
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-4 text-sm text-gray-600 mb-4">
                      <span>{job.location}</span>
                      <span>{job.salary}</span>
                      <span>{job.postedDate}</span>
                    </div>
                    <p className="text-gray-700 mb-4">{job.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* My Applications Tab */}
        {activeTab === 'applications' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">My Applications</h2>
            {applications.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-12 text-center">
                <p className="text-gray-600 text-lg">You haven't applied to any jobs yet</p>
              </div>
            ) : (
              <div className="grid gap-6">
                {applications.map(app => (
                  <div key={app.id} className="bg-white rounded-lg shadow-lg p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-900">{app.jobTitle}</h3>
                        <p className="text-gray-600">Applied on {app.appliedDate}</p>
                      </div>
                      <div className="flex gap-2 items-start">
                        <span className={`px-4 py-2 rounded-full font-semibold text-sm ${
                          app.status === 'PENDING'
                            ? 'bg-yellow-100 text-yellow-700'
                            : app.status === 'ACCEPTED'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {app.status}
                        </span>
                        <button
                          onClick={() => handleCancelApplication(app.id, app.jobTitle)}
                          className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg font-semibold transition text-sm"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
