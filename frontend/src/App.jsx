import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import PhaseSelection from './pages/PhaseSelection';
import Assessment from './pages/Assessment';
import LearningPlan from './pages/LearningPlan';
import AnxietyDashboard from './pages/AnxietyDashboard';
import StressDashboard from './pages/StressDashboard';
import LowMoodDashboard from './pages/LowMoodDashboard';
import SocialSituationsDashboard from './pages/SocialSituationsDashboard';
import SleepDashboard from './pages/SleepDashboard';
import CheckInModule from './pages/modules/anxiety/CheckInModule';
import BreathingModule from './pages/modules/anxiety/BreathingModule';
import GroundingModule from './pages/modules/anxiety/GroundingModule';
import ReframingModule from './pages/modules/anxiety/ReframingModule';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  const [user, setUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check if user has a valid cookie token for auto-login
    const checkAuth = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/users/verify', {
          credentials: 'include'
        });
        if (response.ok) {
          const data = await response.json();
          setUser(data.user);
          
          // Smart routing for persistent state
          const authPaths = ['/login', '/signup'];
          const isAuthPage = authPaths.includes(location.pathname);
          const isHomePage = location.pathname === '/';
          
          if (data.user.condition) {
            // If they have a condition and try to visit home or login/signup, redirect to dashboard
            if (isAuthPage || isHomePage) {
              navigate(`/modules/${data.user.condition.toLowerCase()}`, { replace: true });
            }
          } else {
            // If they don't have a condition but try to visit login/signup, redirect to phase selection
            if (isAuthPage) {
              navigate('/phase', { replace: true });
            }
          }
        } else {
          setUser(null);
        }
      } catch (err) {
        console.error("Auto-login failed:", err);
        setUser(null);
      } finally {
        setLoadingAuth(false);
      }
    };
    
    checkAuth();
  }, [navigate, location.pathname]);

  if (loadingAuth) {
    return <div className="min-h-screen flex items-center justify-center bg-[#f7faf7] text-primary">Loading...</div>;
  }

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden">
      {/* Navbar — always constrained */}
      <div className="px-8 max-w-7xl mx-auto w-full">
        <Navbar user={user} />
      </div>

      {/* Page Content */}
      <Routes>
        {/* Home — full width, no container */}
        <Route path="/" element={<Home />} />

        {/* Auth routes — constrained */}
        <Route path="/login" element={
          <div className="flex flex-col min-h-[calc(100vh-100px)] px-8 max-w-7xl mx-auto w-full">
            <Login />
          </div>
        } />
        <Route path="/signup" element={
          <div className="flex flex-col min-h-[calc(100vh-100px)] px-8 max-w-7xl mx-auto w-full">
            <SignUp />
          </div>
        } />
        
        {/* Protected Routes — constrained */}
        <Route element={<ProtectedRoute user={user} />}>
          <Route path="/phase" element={
            <div className="flex flex-col min-h-[calc(100vh-100px)] px-8 max-w-7xl mx-auto w-full">
              <PhaseSelection />
            </div>
          } />
          <Route path="/assessment" element={
            <div className="flex flex-col min-h-[calc(100vh-100px)] px-8 max-w-7xl mx-auto w-full">
              <Assessment />
            </div>
          } />
          <Route path="/plan" element={
            <div className="flex flex-col min-h-[calc(100vh-100px)] px-8 max-w-7xl mx-auto w-full">
              <LearningPlan />
            </div>
          } />
          
          {/* Condition Dashboards */}
          <Route path="/modules/anxiety" element={<AnxietyDashboard />} />
          <Route path="/modules/stress" element={<StressDashboard />} />
          <Route path="/modules/lowmood" element={<LowMoodDashboard />} />
          <Route path="/modules/socialsituations" element={<SocialSituationsDashboard />} />
          <Route path="/modules/sleep" element={<SleepDashboard />} />
          
          {/* Anxiety Modules */}
          <Route path="/modules/anxiety/checkin" element={<CheckInModule />} />
          <Route path="/modules/anxiety/breathing" element={<BreathingModule />} />
          <Route path="/modules/anxiety/grounding" element={<GroundingModule />} />
          <Route path="/modules/anxiety/reframing" element={<ReframingModule />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
