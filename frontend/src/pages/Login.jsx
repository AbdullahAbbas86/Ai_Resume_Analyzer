import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      setTimeout(() => {
        if (!email || !password) {
          setError('Please enter email and password');
          setLoading(false);
          return;
        }

        // Check if user exists in localStorage
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const foundUser = users.find(u => u.email === email && u.password === password);

        if (foundUser) {
          // User found, login with their stored role
          login(foundUser, 'mock-token-' + Date.now());
          
          // Navigate based on role
          if (foundUser.role === 'ADMIN') {
            navigate('/admin/dashboard');
          } else if (foundUser.role === 'RECRUITER') {
            navigate('/recruiter/dashboard');
          } else {
            navigate('/jobseeker/dashboard');
          }
        } else {
          setError('Invalid email or password');
        }
      }, 800);
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (role) => {
    const demoUsers = {
      ADMIN: {
        name: 'Admin User',
        email: 'admin@demo.com',
        role: 'ADMIN',
        password: 'demo123'
      },
      RECRUITER: {
        name: 'Recruiter User',
        email: 'recruiter@demo.com',
        role: 'RECRUITER',
        password: 'demo123'
      },
      JOBSEEKER: {
        name: 'Job Seeker',
        email: 'jobseeker@demo.com',
        role: 'JOBSEEKER',
        password: 'demo123'
      }
    };

    const demoUser = demoUsers[role];
    login(demoUser, 'mock-token-' + Date.now());

    if (role === 'ADMIN') {
      navigate('/admin/dashboard');
    } else if (role === 'RECRUITER') {
      navigate('/recruiter/dashboard');
    } else {
      navigate('/jobseeker/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-8">
            <div className="flex items-center justify-center space-x-3 mb-2">
              <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🔐</span>
              </div>
              <h1 className="text-2xl font-bold text-white">Login</h1>
            </div>
            <p className="text-blue-100 text-center text-sm">Welcome back to AI Resume Analyzer</p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="p-8 space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Role Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Login As:
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedRole('JOBSEEKER')}
                  className={`py-2 px-3 rounded-lg font-semibold text-sm transition-all duration-200 ${
                    selectedRole === 'JOBSEEKER'
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  👤 Job Seeker
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedRole('RECRUITER')}
                  className={`py-2 px-3 rounded-lg font-semibold text-sm transition-all duration-200 ${
                    selectedRole === 'RECRUITER'
                      ? 'bg-green-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  💼 Recruiter
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedRole('ADMIN')}
                  className={`py-2 px-3 rounded-lg font-semibold text-sm transition-all duration-200 ${
                    selectedRole === 'ADMIN'
                      ? 'bg-red-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  ⚙️ Admin
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-400 text-white font-semibold rounded-lg transition-all duration-200 shadow-md hover:shadow-lg disabled:cursor-not-allowed"
            >
              {loading ? '⏳ Logging in...' : '🔓 Login'}
            </button>

            <div className="text-center text-sm text-gray-600">
              Don't have an account?{' '}
              <Link to="/signup" className="text-blue-600 font-semibold hover:underline">
                Sign up here
              </Link>
            </div>
          </form>

          {/* Demo Logins */}
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 border-t border-purple-200 px-6 py-6">
            <p className="text-sm font-semibold text-gray-700 mb-3">Try Demo Accounts:</p>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => handleDemoLogin('JOBSEEKER')}
                className="w-full px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-semibold transition"
              >
                👤 Job Seeker Demo
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin('RECRUITER')}
                className="w-full px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm font-semibold transition"
              >
                💼 Recruiter Demo
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin('ADMIN')}
                className="w-full px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-semibold transition"
              >
                ⚙️ Admin Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

