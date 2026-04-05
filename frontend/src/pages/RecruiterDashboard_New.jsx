import { useState, useEffect } from 'react';
import { jobAPI, applicationAPI } from '../services/api';

export default function RecruiterDashboard() {
  const [jobs, setJobs] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPostForm, setShowPostForm] = useState(false);
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState('jobs'); // jobs, applicants
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    jobType: 'Full-time',
    salary: '',
    experience: 0,
    requiredSkills: '',
    applicationDeadline: ''
  });

  useEffect(() => {
    fetchJobs();
  }, []);

  useEffect(() => {
    if (selectedJob) {
      fetchApplicants(selectedJob._id);
    }
  }, [selectedJob]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await jobAPI.getMyJobs();
      setJobs(response.data);
    } catch (err) {
      setMessage('Error loading jobs: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const fetchApplicants = async (jobId) => {
    try {
      const response = await jobAPI.getJobApplicants(jobId);
      setApplicants(response.data);
    } catch (err) {
      setMessage('Error loading applicants: ' + (err.response?.data?.message || err.message));
    }
  };

  const handlePostJob = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.applicationDeadline) {
      setMessage('Please fill all required fields');
      return;
    }

    try {
      await jobAPI.createJob({
        ...formData,
        requiredSkills: formData.requiredSkills.split(',').map(s => s.trim()).filter(s => s),
        experience: parseInt(formData.experience)
      });
      setMessage('Job posted successfully!');
      setShowPostForm(false);
      setFormData({
        title: '',
        description: '',
        location: '',
        jobType: 'Full-time',
        salary: '',
        experience: 0,
        requiredSkills: '',
        applicationDeadline: ''
      });
      fetchJobs();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to post job');
    }
  };

  const handleUpdateStatus = async (applicationId, status) => {
    try {
      await applicationAPI.updateApplicationStatus(applicationId, { status });
      setMessage('Application status updated!');
      if (selectedJob) {
        fetchApplicants(selectedJob._id);
      }
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to update status');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Recruiter Dashboard</h1>
            <p className="text-gray-600">Manage job posts and review applicants</p>
          </div>
          <button
            onClick={() => setShowPostForm(!showPostForm)}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
          >
            {showPostForm ? '✕ Cancel' : '➕ Post New Job'}
          </button>
        </div>

        {/* Message */}
        {message && (
          <div className={`mb-6 p-4 rounded-lg ${
            message.includes('successfully') 
              ? 'bg-green-50 text-green-700 border border-green-200' 
              : 'bg-red-50 text-red-700 border border-red-200'
          }`}>
            {message}
          </div>
        )}

        {/* Post Job Form */}
        {showPostForm && (
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Post a New Job</h2>
            <form onSubmit={handlePostJob} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Job Title */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Job Title *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    placeholder="e.g., Senior React Developer"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    placeholder="e.g., New York, NY"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Job Type */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Job Type
                  </label>
                  <select
                    value={formData.jobType}
                    onChange={(e) => setFormData({...formData, jobType: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Contract</option>
                    <option>Remote</option>
                  </select>
                </div>

                {/* Salary */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Salary Range
                  </label>
                  <input
                    type="text"
                    value={formData.salary}
                    onChange={(e) => setFormData({...formData, salary: e.target.value})}
                    placeholder="e.g., $80,000 - $120,000"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Experience */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Years of Experience Required
                  </label>
                  <input
                    type="number"
                    value={formData.experience}
                    onChange={(e) => setFormData({...formData, experience: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Application Deadline */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Application Deadline *
                  </label>
                  <input
                    type="date"
                    value={formData.applicationDeadline}
                    onChange={(e) => setFormData({...formData, applicationDeadline: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Job Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Describe the job, responsibilities, and requirements..."
                  rows="5"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Required Skills */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Required Skills (comma-separated)
                </label>
                <input
                  type="text"
                  value={formData.requiredSkills}
                  onChange={(e) => setFormData({...formData, requiredSkills: e.target.value})}
                  placeholder="e.g., React, Node.js, MongoDB"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
              >
                Post Job
              </button>
            </form>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('jobs')}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'jobs'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            My Jobs ({jobs.length})
          </button>
          <button
            onClick={() => setActiveTab('applicants')}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'applicants'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Applicants ({selectedJob ? applicants.length : 0})
          </button>
        </div>

        {/* Jobs Tab */}
        {activeTab === 'jobs' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Jobs List */}
            <div className="lg:col-span-2">
              {jobs.length === 0 ? (
                <div className="bg-white rounded-lg shadow p-8 text-center">
                  <p className="text-gray-500 mb-4">No jobs posted yet</p>
                  <button
                    onClick={() => setShowPostForm(true)}
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
                  >
                    Post Your First Job
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {jobs.map((job) => (
                    <div
                      key={job._id}
                      onClick={() => { setSelectedJob(job); setActiveTab('applicants'); }}
                      className={`bg-white rounded-lg shadow p-6 cursor-pointer transition-all hover:shadow-lg ${
                        selectedJob?._id === job._id ? 'ring-2 ring-blue-600' : ''
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
                          <p className="text-gray-600">📍 {job.location || 'Remote'}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          job.status === 'OPEN' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {job.status}
                        </span>
                      </div>

                      <p className="text-gray-700 text-sm mb-4 line-clamp-2">{job.description}</p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {job.requiredSkills?.slice(0, 3).map((skill, idx) => (
                          <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                            {skill}
                          </span>
                        ))}
                        {job.requiredSkills?.length > 3 && (
                          <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                            +{job.requiredSkills.length - 3}
                          </span>
                        )}
                      </div>

                      <div className="flex justify-between text-sm text-gray-600">
                        <span>📅 Deadline: {new Date(job.applicationDeadline).toLocaleDateString()}</span>
                        <span>💰 {job.salary}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Job Summary */}
            {selectedJob && (
              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg shadow p-6 sticky top-20">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{selectedJob.title}</h3>
                  <div className="space-y-4 text-sm">
                    <div>
                      <p className="text-gray-600">Location</p>
                      <p className="font-semibold">{selectedJob.location || 'Remote'}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Job Type</p>
                      <p className="font-semibold">{selectedJob.jobType}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Salary</p>
                      <p className="font-semibold text-green-600">{selectedJob.salary}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Experience</p>
                      <p className="font-semibold">{selectedJob.experience} years</p>
                    </div>
                    <hr />
                    <div>
                      <p className="text-gray-600 mb-2">Total Applicants</p>
                      <p className="text-2xl font-bold text-blue-600">{applicants.length}</p>
                    </div>
                    <button
                      onClick={() => setActiveTab('applicants')}
                      className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg"
                    >
                      View Applicants
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Applicants Tab */}
        {activeTab === 'applicants' && selectedJob && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{selectedJob.title} - Applicants</h2>
            {applicants.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <p className="text-gray-500">No applicants yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {applicants.map((app) => (
                  <div key={app._id} className="bg-white rounded-lg shadow p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{app.userId?.name}</h3>
                        <p className="text-sm text-gray-600">{app.userId?.email}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-blue-600">{Math.round(app.matchScore)}%</p>
                        <p className="text-xs text-gray-600">Match Score</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
                      <div>
                        <p className="text-gray-600">Applied on</p>
                        <p className="font-semibold">{new Date(app.appliedAt).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Status</p>
                        <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                          app.status === 'APPLIED' ? 'bg-blue-100 text-blue-800' :
                          app.status === 'SHORTLISTED' ? 'bg-green-100 text-green-800' :
                          app.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {app.status}
                        </span>
                      </div>
                      <div>
                        <p className="text-gray-600">Resume</p>
                        <p className="font-semibold text-sm">{app.resumeId?.fileName || 'Resume'}</p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      {app.status === 'APPLIED' && (
                        <>
                          <button
                            onClick={() => handleUpdateStatus(app._id, 'SHORTLISTED')}
                            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors"
                          >
                            Shortlist
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(app._id, 'REJECTED')}
                            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors"
                          >
                            Reject
                          </button>
                        </>
                      )}
                      {app.status === 'SHORTLISTED' && (
                        <button
                          onClick={() => handleUpdateStatus(app._id, 'REJECTED')}
                          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors"
                        >
                          Remove Shortlist
                        </button>
                      )}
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
