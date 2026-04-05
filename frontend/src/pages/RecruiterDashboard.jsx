import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export default function RecruiterDashboard() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [activeTab, setActiveTab] = useState('jobs');
  const [showJobForm, setShowJobForm] = useState(false);
  const [newJob, setNewJob] = useState({
    title: '',
    company: '',
    location: '',
    salary: '',
    description: ''
  });

  const [allJobs, setAllJobs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Load only current recruiter's jobs
    const recruiterJobsData = JSON.parse(localStorage.getItem('recruiterJobsData') || '{}');
    const currentRecruiterJobs = user?.email ? recruiterJobsData[user.email] || [] : [];
    setJobs(currentRecruiterJobs);

    // Load applicants for current recruiter's jobs
    const storedApplicants = JSON.parse(localStorage.getItem('jobApplicants') || '[]');
    const currentRecruiterApplicants = storedApplicants.filter(app => {
      const jobPostedByCurrentRecruiter = currentRecruiterJobs.some(j => j.id === app.jobId);
      return jobPostedByCurrentRecruiter;
    });
    setApplicants(currentRecruiterApplicants);

    // Load all jobs from all recruiters
    const allRecruiterJobs = Object.values(recruiterJobsData).flat();
    setAllJobs(allRecruiterJobs);
  }, [user]);

  const handleAddJob = () => {
    if (!newJob.title.trim()) {
      alert('Please enter job title');
      return;
    }

    const job = {
      id: 'job-' + Date.now(),
      ...newJob,
      postedBy: user?.name,
      postedByEmail: user?.email,
      postedDate: new Date().toLocaleDateString(),
      applicants: 0
    };

    // Store recruiter jobs by email
    const recruiterJobsData = JSON.parse(localStorage.getItem('recruiterJobsData') || '{}');
    const recruiterEmail = user?.email;
    if (!recruiterJobsData[recruiterEmail]) {
      recruiterJobsData[recruiterEmail] = [];
    }
    recruiterJobsData[recruiterEmail].push(job);
    localStorage.setItem('recruiterJobsData', JSON.stringify(recruiterJobsData));

    // Update local state for current recruiter
    const updatedJobs = [...jobs, job];
    setJobs(updatedJobs);
    setAllJobs([...allJobs, job]);

    setNewJob({ title: '', company: '', location: '', salary: '', description: '' });
    setShowJobForm(false);
  };

  const handleDeleteJob = (jobId) => {
    const updatedJobs = jobs.filter(j => j.id !== jobId);
    setJobs(updatedJobs);

    // Update recruiter-specific jobs in storage
    const recruiterJobsData = JSON.parse(localStorage.getItem('recruiterJobsData') || '{}');
    if (recruiterJobsData[user?.email]) {
      recruiterJobsData[user.email] = recruiterJobsData[user.email].filter(j => j.id !== jobId);
      localStorage.setItem('recruiterJobsData', JSON.stringify(recruiterJobsData));
    }

    // Update all jobs
    const updatedAllJobs = allJobs.filter(j => j.id !== jobId);
    setAllJobs(updatedAllJobs);
  };

  const handleAcceptApplicant = (applicantId) => {
    const updatedApplicants = applicants.map(a =>
      a.id === applicantId ? { ...a, status: 'ACCEPTED' } : a
    );
    setApplicants(updatedApplicants);
    localStorage.setItem('jobApplicants', JSON.stringify(updatedApplicants));
  };

  const handleRejectApplicant = (applicantId) => {
    const updatedApplicants = applicants.map(a =>
      a.id === applicantId ? { ...a, status: 'REJECTED' } : a
    );
    setApplicants(updatedApplicants);
    localStorage.setItem('jobApplicants', JSON.stringify(updatedApplicants));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div>
            <h1 className="text-4xl font-bold"> Recruiter Dashboard</h1>
            <p className="text-purple-100">Post jobs and manage candidates</p>
          </div>
          <p className="text-purple-100">Welcome, {user?.name}!</p>
        </div>
      </div>

      {/* Status Cards */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-purple-500">
            <h3 className="text-gray-600 font-semibold mb-2">📤 Active Jobs</h3>
            <p className="text-4xl font-bold text-purple-600">{jobs.length}</p>
            <p className="text-sm text-gray-500 mt-2">Posted by you</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-blue-500">
            <h3 className="text-gray-600 font-semibold mb-2">👥 Total Applicants</h3>
            <p className="text-4xl font-bold text-blue-600">{applicants.length}</p>
            <p className="text-sm text-gray-500 mt-2">Applied candidates</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500">
            <h3 className="text-gray-600 font-semibold mb-2">✅ Accepted</h3>
            <p className="text-4xl font-bold text-green-600">
              {applicants.filter(a => a.status === 'ACCEPTED').length}
            </p>
            <p className="text-sm text-gray-500 mt-2">Final selections</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('jobs')}
              className={`flex-1 px-6 py-4 font-semibold transition ${
                activeTab === 'jobs'
                  ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Posted Jobs
            </button>
            <button
              onClick={() => setActiveTab('applicants')}
              className={`flex-1 px-6 py-4 font-semibold transition ${
                activeTab === 'applicants'
                  ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Applicants
            </button>
            <button
              onClick={() => setActiveTab('allJobs')}
              className={`flex-1 px-6 py-4 font-semibold transition ${
                activeTab === 'allJobs'
                  ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              All Jobs
            </button>
          </div>

          {/* Jobs Tab */}
          {activeTab === 'jobs' && (
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Your Job Postings</h2>
                <button
                  onClick={() => setShowJobForm(!showJobForm)}
                  className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition"
                >
                  {showJobForm ? '✕ Cancel' : '+ Post New Job'}
                </button>
              </div>

              {/* Job Form */}
              {showJobForm && (
                <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-6 mb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Post a New Job</h3>
                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Job Title"
                      value={newJob.title}
                      onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                    />
                    <input
                      type="text"
                      placeholder="Company Name"
                      value={newJob.company}
                      onChange={(e) => setNewJob({ ...newJob, company: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                    />
                    <input
                      type="text"
                      placeholder="Location"
                      value={newJob.location}
                      onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                    />
                    <input
                      type="text"
                      placeholder="Salary Range"
                      value={newJob.salary}
                      onChange={(e) => setNewJob({ ...newJob, salary: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                    />
                    <textarea
                      placeholder="Job Description"
                      value={newJob.description}
                      onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 h-24 resize-none"
                    />
                    <button
                      onClick={handleAddJob}
                      className="w-full px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition"
                    >
                      Post Job
                    </button>
                  </div>
                </div>
              )}

              {/* Jobs List */}
              <div className="space-y-4">
                {jobs.length === 0 ? (
                  <p className="text-center text-gray-600 py-8">No jobs posted yet. Click "Post New Job" to get started!</p>
                ) : (
                  jobs.map(job => (
                    <div key={job.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
                          <p className="text-gray-600">{job.company}</p>
                        </div>
                        <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">
                          {job.applicants} applicants
                        </span>
                      </div>
                      <div className="flex gap-4 text-sm text-gray-600 mb-4">
                        <span>📍 {job.location}</span>
                        <span>💰 {job.salary}</span>
                        <span>📅 {job.postedDate}</span>
                      </div>
                      <p className="text-gray-700 mb-4">{job.description}</p>
                      <button
                        onClick={() => handleDeleteJob(job.id)}
                        className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition text-sm"
                      >
                        Delete Job
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* All Jobs Tab */}
          {activeTab === 'allJobs' && (
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Browse All Jobs</h2>
              
              {/* Search Bar */}
              <div className="mb-6">
                <input
                  type="text"
                  placeholder="Search jobs by title, company, or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              {allJobs.filter(job => {
                const query = searchQuery.toLowerCase();
                return (
                  job.title.toLowerCase().includes(query) ||
                  job.company.toLowerCase().includes(query) ||
                  job.location.toLowerCase().includes(query) ||
                  job.description.toLowerCase().includes(query)
                );
              }).length === 0 ? (
                <div className="bg-white rounded-lg shadow p-12 text-center">
                  <p className="text-gray-600 text-lg">
                    {searchQuery ? 'No jobs match your search' : 'No jobs available'}
                  </p>
                </div>
              ) : (
                <div className="grid gap-6">
                  {allJobs.filter(job => {
                    const query = searchQuery.toLowerCase();
                    return (
                      job.title.toLowerCase().includes(query) ||
                      job.company.toLowerCase().includes(query) ||
                      job.location.toLowerCase().includes(query) ||
                      job.description.toLowerCase().includes(query)
                    );
                  }).map(job => (
                    <div key={job.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-gray-900">{job.title}</h3>
                          <p className="text-gray-600 text-lg">{job.company}</p>
                          <p className="text-sm text-gray-500 mt-1">Posted by: {job.postedBy}</p>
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

          {/* Applicants Tab */}
          {activeTab === 'applicants' && (
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Job Applicants</h2>
              <div className="space-y-4">
                {applicants.length === 0 ? (
                  <p className="text-center text-gray-600 py-8">No applicants yet.</p>
                ) : (
                  applicants.map(applicant => (
                    <div key={applicant.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-gray-900">{applicant.candidateName}</h3>
                          <p className="text-gray-600">Applied for: {applicant.jobTitle}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          applicant.status === 'PENDING'
                            ? 'bg-yellow-100 text-yellow-700'
                            : applicant.status === 'ACCEPTED'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {applicant.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-4">📧 {applicant.candidateEmail}</p>
                      {applicant.status === 'PENDING' && (
                        <div className="flex gap-3">
                          <button
                            onClick={() => handleAcceptApplicant(applicant.id)}
                            className="flex-1 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition"
                          >
                            ✅ Accept
                          </button>
                          <button
                            onClick={() => handleRejectApplicant(applicant.id)}
                            className="flex-1 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition"
                          >
                            ❌ Reject
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
