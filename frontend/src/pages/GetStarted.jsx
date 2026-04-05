import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function GetStarted() {
  const { isAuthenticated, user } = useAuth();

  // Redirect authenticated users to their dashboard
  if (isAuthenticated) {
    if (user?.role === 'ADMIN') {
      return <Navigate to="/admin/dashboard" replace />;
    } else if (user?.role === 'RECRUITER') {
      return <Navigate to="/recruiter/dashboard" replace />;
    } else {
      return <Navigate to="/jobseeker/dashboard" replace />;
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="mb-8 animate-bounce">
          <span className="text-7xl">📄</span>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
          AI-Powered Resume Analyzer
        </h1>
        
        <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
          Transform your resume into a powerful job-hunting tool. Get instant AI feedback, find job matches, and improve your chances of landing your dream role.
        </p>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-16">
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="text-4xl mb-4">👤</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">For Job Seekers</h3>
            <p className="text-gray-600">Upload your resume, get AI analysis, match with jobs, and apply with confidence</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="text-4xl mb-4">💼</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">For Recruiters</h3>
            <p className="text-gray-600">Post jobs, manage applicants, review resumes, and schedule interviews effortlessly</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="text-4xl mb-4">⚙️</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">For Admins</h3>
            <p className="text-gray-600">Manage users, monitor platform activity, and ensure system security</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-16">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">78%</div>
            <p className="text-gray-700">Average Resume Quality Score</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-600 mb-2">10k+</div>
            <p className="text-gray-700">Resumes Analyzed</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-pink-600 mb-2">92%</div>
            <p className="text-gray-700">User Satisfaction Rate</p>
          </div>
        </div>

        {/* Role Selection */}
        <div className="mb-12">
          <p className="text-gray-600 mb-8 text-lg">Choose your role to get started:</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <Link
              to="/signup?role=JOBSEEKER"
              className="group bg-white rounded-xl shadow-lg p-8 hover:shadow-xl hover:scale-105 transition-all duration-200 border-2 border-transparent hover:border-blue-600"
            >
              <div className="text-5xl mb-4">👤</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Job Seeker</h3>
              <p className="text-gray-600 text-sm mb-4">Upload & analyze resumes, match with jobs, apply for opportunities</p>
              <span className="text-blue-600 font-semibold group-hover:translate-x-1 transition-transform inline-block">Get Started →</span>
            </Link>

            <Link
              to="/signup?role=RECRUITER"
              className="group bg-white rounded-xl shadow-lg p-8 hover:shadow-xl hover:scale-105 transition-all duration-200 border-2 border-transparent hover:border-green-600"
            >
              <div className="text-5xl mb-4">💼</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Recruiter</h3>
              <p className="text-gray-600 text-sm mb-4">Post jobs, manage applicants, review resumes, schedule interviews</p>
              <span className="text-green-600 font-semibold group-hover:translate-x-1 transition-transform inline-block">Get Started →</span>
            </Link>

            <Link
              to="/signup?role=ADMIN"
              className="group bg-white rounded-xl shadow-lg p-8 hover:shadow-xl hover:scale-105 transition-all duration-200 border-2 border-transparent hover:border-red-600"
            >
              <div className="text-5xl mb-4">⚙️</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Admin</h3>
              <p className="text-gray-600 text-sm mb-4">Manage users, monitor activity, ensure security & compliance</p>
              <span className="text-red-600 font-semibold group-hover:translate-x-1 transition-transform inline-block">Get Started →</span>
            </Link>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          <Link
            to="/signup"
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-200"
          >
            Create Account
          </Link>
          <Link
            to="/login"
            className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition-all duration-200"
          >
            Sign In
          </Link>
        </div>

        <p className="text-gray-600 mt-6">Already have an account? <Link to="/login" className="text-blue-600 font-semibold hover:underline">Login here</Link></p>
      </div>

      {/* How It Works Section */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">How It Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Create Account</h3>
              <p className="text-gray-600">Sign up with your email and select your role</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Access Dashboard</h3>
              <p className="text-gray-600">Log in to your role-specific dashboard</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-pink-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Start Using</h3>
              <p className="text-gray-600">Begin uploading resumes or posting jobs</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Succeed</h3>
              <p className="text-gray-600">Land jobs or hire the best candidates</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Career?</h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of job seekers and recruiters who are already using our AI-powered platform.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/signup"
              className="inline-block px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-opacity-90 transition-all duration-200"
            >
              Start for Free
            </Link>
            <Link
              to="/login"
              className="inline-block px-8 py-4 bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-800 transition-all duration-200"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
