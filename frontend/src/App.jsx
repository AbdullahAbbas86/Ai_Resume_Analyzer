import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import GetStarted from './pages/GetStarted';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Features from './pages/Features';
import Opportunities from './pages/Opportunities';
import Home from './pages/Home';
import AdminDashboard from './pages/AdminDashboard';
import RecruiterDashboard from './pages/RecruiterDashboard';
import JobSeekerDashboard from './pages/JobSeekerDashboard';

// Protected Route Component
function ProtectedRoute({ element, requiredRole }) {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return element;
}

function AppRoutes() {
  const { isAuthenticated, user } = useAuth();

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/features" element={<Features />} />
      <Route path="/opportunities" element={<Opportunities />} />

      {/* Protected Dashboard Routes */}
      <Route
        path="/admin/dashboard"
        element={<ProtectedRoute element={<AdminDashboard />} requiredRole="ADMIN" />}
      />
      <Route
        path="/recruiter/dashboard"
        element={<ProtectedRoute element={<RecruiterDashboard />} requiredRole="RECRUITER" />}
      />
      <Route
        path="/jobseeker/dashboard"
        element={<ProtectedRoute element={<JobSeekerDashboard />} requiredRole="JOBSEEKER" />}
      />

      {/* Home Route - redirects authenticated users to their role dashboard */}
      <Route
        path="/"
        element={
          isAuthenticated ? (
            user?.role === 'ADMIN' ? (
              <Navigate to="/admin/dashboard" replace />
            ) : user?.role === 'RECRUITER' ? (
              <Navigate to="/recruiter/dashboard" replace />
            ) : user?.role === 'JOBSEEKER' ? (
              <Navigate to="/jobseeker/dashboard" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          ) : (
            <GetStarted />
          )
        }
      />

      {/* Fallback for old routes */}
      <Route path="/upload" element={<Navigate to="/jobseeker/dashboard" replace />} />
      <Route path="/home" element={<Navigate to="/jobseeker/dashboard" replace />} />

      {/* 404 - Not Found */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <Navbar />
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;
