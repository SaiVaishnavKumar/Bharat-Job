import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layout/MainLayout';
import Home from '../pages/Home';
import Dashboard from '../pages/Dashboard';
import Login from '../pages/Login';
import SignUp from '../pages/SignUp';
import Pricing from '../pages/Pricing';
import Jobs from '../pages/Jobs';
import JobDetail from '../pages/JobDetail';
import ATSChecker from '../pages/ATSChecker';
import AIInterview from '../pages/AIInterview';
import AIMentor from '../pages/AIMentor';
import ResumeBuilder from '../pages/ResumeBuilder';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="jobs" element={<Jobs />} />
        <Route path="jobs/:id" element={<JobDetail />} />
        <Route path="pricing" element={<Pricing />} />
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<SignUp />} />
        {/* Protected Routes */}
        <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="ats-checker" element={<ProtectedRoute><ATSChecker /></ProtectedRoute>} />
        <Route path="ai-interview" element={<ProtectedRoute><AIInterview /></ProtectedRoute>} />
        <Route path="ai-mentor" element={<ProtectedRoute><AIMentor /></ProtectedRoute>} />
        <Route path="resume-builder" element={<ProtectedRoute><ResumeBuilder /></ProtectedRoute>} />
      </Route>
    </Routes>
  );
}
