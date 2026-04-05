import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const [searchParams] = useSearchParams();
  const roleParam = searchParams.get('role');
  const [step, setStep] = useState(roleParam ? 'form' : 'role'); // 'role' or 'form'
  const [selectedRole, setSelectedRole] = useState(roleParam || '');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { signup } = useAuth();

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setStep('form');
    setError('');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.name.trim()) {
      setError('Name is required');
      return;
    }
    if (!formData.email.trim()) {
      setError('Email is required');
      return;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      // Simulate API call
      setTimeout(() => {
        const user = {
          id: 'user-' + Date.now(),
          name: formData.name,
          email: formData.email,
          role: selectedRole
        };

        signup(user, 'mock-token-' + Date.now());
        
        // Navigate to role-specific dashboard
        if (selectedRole === 'ADMIN') {
          navigate('/admin/dashboard');
        } else if (selectedRole === 'RECRUITER') {
          navigate('/recruiter/dashboard');
        } else {
          navigate('/jobseeker/dashboard');
        }
      }, 800);
    } catch (err) {
      setError('Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Role Selection Step
  if (step === 'role') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="w-full max-w-2xl">
          <div className="bg-white rounded-lg shadow-xl overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-8 text-center">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <span className="text-4xl">📄</span>
              </div>
              <h1 className="text-3xl font-bold text-white mb-2">AI Resume Analyzer</h1>
              <p className="text-blue-100">Choose your role to get started</p>
            </div>

            {/* Role Selection Cards */}
            <div className="p-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Job Seeker */}
                <button
                  onClick={() => handleRoleSelect('JOBSEEKER')}
                  className="p-8 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:shadow-lg transition group text-left"
                >
                  <div className="text-5xl mb-4 group-hover:scale-110 transition">👤</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Job Seeker</h3>
                  <p className="text-gray-600 text-sm mb-4">Upload resumes, get AI analysis, and apply for jobs</p>
                  <ul className="text-xs text-gray-700 space-y-2">
                    <li>✓ Resume Upload & Analysis</li>
                    <li>✓ AI Suggestions</li>
                    <li>✓ Job Matching</li>
                    <li>✓ Apply for Jobs</li>
                  </ul>
                </button>

                {/* Recruiter */}
                <button
                  onClick={() => handleRoleSelect('RECRUITER')}
                  className="p-8 border-2 border-gray-200 rounded-xl hover:border-purple-500 hover:shadow-lg transition group text-left"
                >
                  <div className="text-5xl mb-4 group-hover:scale-110 transition">💼</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Recruiter</h3>
                  <p className="text-gray-600 text-sm mb-4">Post jobs and manage candidates easily</p>
                  <ul className="text-xs text-gray-700 space-y-2">
                    <li>✓ Post Jobs</li>
                    <li>✓ View Applicants</li>
                    <li>✓ Manage Applications</li>
                    <li>✓ Schedule Interviews</li>
                  </ul>
                </button>

                {/* Admin */}
                <button
                  onClick={() => handleRoleSelect('ADMIN')}
                  className="p-8 border-2 border-gray-200 rounded-xl hover:border-red-500 hover:shadow-lg transition group text-left"
                >
                  <div className="text-5xl mb-4 group-hover:scale-110 transition">⚙️</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Admin</h3>
                  <p className="text-gray-600 text-sm mb-4">Manage users and monitor platform activity</p>
                  <ul className="text-xs text-gray-700 space-y-2">
                    <li>✓ Manage Users</li>
                    <li>✓ View Activity</li>
                    <li>✓ Manage Roles</li>
                    <li>✓ System Settings</li>
                  </ul>
                </button>
              </div>

              <div className="mt-8 text-center text-sm text-gray-600">
                Already have an account?{' '}
                <Link to="/login" className="text-blue-600 font-semibold hover:underline">
                  Login here
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Registration Form Step
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-blue-700 px-6 py-8">
            <div className="flex items-center justify-center space-x-3 mb-2">
              <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                <span className="text-2xl">📄</span>
              </div>
              <h1 className="text-2xl font-bold text-white">Create Account</h1>
            </div>
            <p className="text-purple-100 text-center text-sm">
              {selectedRole === 'ADMIN' ? '🔐 Admin' : selectedRole === 'RECRUITER' ? '💼 Recruiter' : '👤 Job Seeker'} Registration
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSignup} className="p-8 space-y-5">
            {error && (
              <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-700 hover:from-purple-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-400 text-white font-semibold rounded-lg transition-all duration-200 shadow-md hover:shadow-lg disabled:cursor-not-allowed"
            >
              {loading ? '⏳ Creating Account...' : '✨ Create Account'}
            </button>

            <button
              type="button"
              onClick={() => setStep('role')}
              className="w-full py-2 text-center text-sm font-semibold text-purple-600 hover:text-purple-700 transition"
            >
              ← Back to Role Selection
            </button>
          </form>

          {/* Terms */}
          <div className="bg-gray-50 border-t border-gray-200 px-6 py-4">
            <p className="text-xs text-gray-600 text-center">
              By signing up, you agree to our Terms of Service and Privacy Policy
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
