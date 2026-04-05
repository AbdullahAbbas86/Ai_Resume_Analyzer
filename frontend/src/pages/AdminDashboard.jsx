import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [users, setUsers] = useState([]);
  const [activeTab, setActiveTab] = useState('users');
  const [allJobs, setAllJobs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [deletedJobs, setDeletedJobs] = useState([]);

  // Mock users data from localStorage
  useEffect(() => {
    const allUsers = JSON.parse(localStorage.getItem('allUsers') || '[]');
    if (allUsers.length === 0) {
      // Initialize with sample data
      const sampleUsers = [
        { id: '1', name: 'John Seeker', email: 'seeker1@example.com', role: 'JOBSEEKER', activity: 'Uploaded resume', status: 'Active' },
        { id: '2', name: 'Jane Recruiter', email: 'recruiter1@example.com', role: 'RECRUITER', activity: 'Posted 2 jobs', status: 'Active' },
        { id: '3', name: 'Admin User', email: 'admin@example.com', role: 'ADMIN', activity: 'System management', status: 'Active' },
      ];
      localStorage.setItem('allUsers', JSON.stringify(sampleUsers));
      setUsers(sampleUsers);
    } else {
      setUsers(allUsers);
    }

    // Load all jobs from all recruiters
    const recruiterJobsData = JSON.parse(localStorage.getItem('recruiterJobsData') || '{}');
    const jobs = Object.values(recruiterJobsData).flat();
    setAllJobs(jobs);

    // Load deleted jobs
    const deleted = JSON.parse(localStorage.getItem('deletedJobs') || '[]');
    setDeletedJobs(deleted);
  }, []);

  const handleChangeRole = (userId, newRole) => {
    const updatedUsers = users.map(u =>
      u.id === userId ? { ...u, role: newRole, activity: `Role changed to ${newRole}` } : u
    );
    setUsers(updatedUsers);
    localStorage.setItem('allUsers', JSON.stringify(updatedUsers));
  };

  const handleRemoveUser = (userId) => {
    const updatedUsers = users.filter(u => u.id !== userId);
    setUsers(updatedUsers);
    localStorage.setItem('allUsers', JSON.stringify(updatedUsers));
  };

  const handleDeleteJob = (job) => {
    // Remove from recruiterJobsData
    const recruiterJobsData = JSON.parse(localStorage.getItem('recruiterJobsData') || '{}');
    
    Object.keys(recruiterJobsData).forEach(recruiterEmail => {
      recruiterJobsData[recruiterEmail] = recruiterJobsData[recruiterEmail].filter(j => j.id !== job.id);
    });
    
    localStorage.setItem('recruiterJobsData', JSON.stringify(recruiterJobsData));
    
    // Remove all applications related to this job
    const allApplications = JSON.parse(localStorage.getItem('jobApplicants') || '[]');
    const updatedApplications = allApplications.filter(app => app.jobId !== job.id);
    localStorage.setItem('jobApplicants', JSON.stringify(updatedApplications));
    
    // Add to deleted jobs
    const updated = [...deletedJobs, { ...job, deletedAt: new Date().toLocaleString() }];
    setDeletedJobs(updated);
    localStorage.setItem('deletedJobs', JSON.stringify(updated));
    
    // Update local state
    const updatedJobs = allJobs.filter(j => j.id !== job.id);
    setAllJobs(updatedJobs);
  };

  const handleRestoreJob = (job) => {
    // Restore to recruiterJobsData
    const recruiterJobsData = JSON.parse(localStorage.getItem('recruiterJobsData') || '{}');
    const recruiterEmail = job.postedByEmail;
    if (!recruiterJobsData[recruiterEmail]) {
      recruiterJobsData[recruiterEmail] = [];
    }
    recruiterJobsData[recruiterEmail].push(job);
    localStorage.setItem('recruiterJobsData', JSON.stringify(recruiterJobsData));
    
    // Remove from deleted jobs
    const updated = deletedJobs.filter(j => j.id !== job.id);
    setDeletedJobs(updated);
    localStorage.setItem('deletedJobs', JSON.stringify(updated));
    
    // Update local state
    setAllJobs([...allJobs, job]);
  };

  const jobSeekerCount = users.filter(u => u.role === 'JOBSEEKER').length;
  const recruiterCount = users.filter(u => u.role === 'RECRUITER').length;
  const adminCount = users.filter(u => u.role === 'ADMIN').length;
  const jobCount = allJobs.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-orange-600 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-4xl font-bold">Admin Dashboard</h1>
              <p className="text-red-100">Manage users and platform activity</p>
            </div>
            <button
              onClick={logout}
              className="px-6 py-2 bg-white text-red-600 font-semibold rounded-lg hover:bg-opacity-90 transition"
            >
              Logout
            </button>
          </div>
          <p className="text-red-100">Welcome, {user?.name}!</p>
        </div>
      </div>

      {/* Status Cards */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-blue-500">
            <h3 className="text-gray-600 font-semibold mb-2">Job Seekers</h3>
            <p className="text-4xl font-bold text-blue-600">{jobSeekerCount}</p>
            <p className="text-sm text-gray-500 mt-2">Active users</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-purple-500">
            <h3 className="text-gray-600 font-semibold mb-2">Recruiters</h3>
            <p className="text-4xl font-bold text-purple-600">{recruiterCount}</p>
            <p className="text-sm text-gray-500 mt-2">Posted jobs</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500">
            <h3 className="text-gray-600 font-semibold mb-2">Job Posts</h3>
            <p className="text-4xl font-bold text-green-600">{jobCount}</p>
            <p className="text-sm text-gray-500 mt-2">Active listings</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-red-500">
            <h3 className="text-gray-600 font-semibold mb-2">Admins</h3>
            <p className="text-4xl font-bold text-red-600">{adminCount}</p>
            <p className="text-sm text-gray-500 mt-2">Platform managers</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('users')}
              className={`flex-1 px-6 py-4 font-semibold transition ${
                activeTab === 'users'
                  ? 'text-red-600 border-b-2 border-red-600 bg-red-50'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Manage Users
            </button>
            <button
              onClick={() => setActiveTab('activity')}
              className={`flex-1 px-6 py-4 font-semibold transition ${
                activeTab === 'activity'
                  ? 'text-red-600 border-b-2 border-red-600 bg-red-50'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Activity Log
            </button>
            <button
              onClick={() => setActiveTab('jobs')}
              className={`flex-1 px-6 py-4 font-semibold transition ${
                activeTab === 'jobs'
                  ? 'text-red-600 border-b-2 border-red-600 bg-red-50'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              All Jobs
            </button>
          </div>

          {/* Users Tab */}
          {activeTab === 'users' && (
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Platform Users</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Email</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Role</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(u => (
                      <tr key={u.id} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="px-6 py-4 text-gray-900 font-medium">{u.name}</td>
                        <td className="px-6 py-4 text-gray-600">{u.email}</td>
                        <td className="px-6 py-4">
                          <select
                            value={u.role}
                            onChange={(e) => handleChangeRole(u.id, e.target.value)}
                            className="px-3 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                          >
                            <option value="JOBSEEKER">👤 Job Seeker</option>
                            <option value="RECRUITER">💼 Recruiter</option>
                            <option value="ADMIN">⚙️ Admin</option>
                          </select>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            u.status === 'Active'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-700'
                          }`}>
                            {u.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => handleRemoveUser(u.id)}
                            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition text-sm"
                          >
                            Remove User
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Activity Tab */}
          {activeTab === 'activity' && (
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Platform Activity</h2>
              <div className="space-y-4">
                {users.map(u => (
                  <div key={u.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-gray-900">{u.name}</p>
                        <p className="text-sm text-gray-600">{u.activity}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        u.role === 'JOBSEEKER'
                          ? 'bg-blue-100 text-blue-700'
                          : u.role === 'RECRUITER'
                          ? 'bg-purple-100 text-purple-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {u.role === 'JOBSEEKER' ? 'Job Seeker' : u.role === 'RECRUITER' ? 'Recruiter' : 'Admin'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* All Jobs Tab */}
          {activeTab === 'jobs' && (
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">All Jobs Posted</h2>
              
              {/* Search Bar */}
              <div className="mb-6">
                <input
                  type="text"
                  placeholder="Search jobs by title, company, or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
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
                    {searchQuery ? 'No jobs match your search' : 'No jobs posted yet'}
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
                        <button
                          onClick={() => handleDeleteJob(job)}
                          className="px-6 py-2 rounded-lg font-semibold transition bg-red-600 hover:bg-red-700 text-white"
                        >
                          Delete Job
                        </button>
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

              {/* Deleted Jobs Section */}
              {deletedJobs.length > 0 && (
                <div className="mt-12">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Deleted Jobs (Undo Available)</h3>
                  <div className="grid gap-6">
                    {deletedJobs.map(job => (
                      <div key={job.id} className="bg-gray-100 rounded-lg shadow-lg p-6 opacity-75 hover:shadow-xl transition">
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex-1">
                            <h3 className="text-2xl font-bold text-gray-700">{job.title}</h3>
                            <p className="text-gray-600 text-lg">{job.company}</p>
                            <p className="text-sm text-gray-500 mt-1">Deleted at: {job.deletedAt}</p>
                          </div>
                          <button
                            onClick={() => handleRestoreJob(job)}
                            className="px-6 py-2 rounded-lg font-semibold transition bg-green-600 hover:bg-green-700 text-white"
                          >
                            Restore
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
