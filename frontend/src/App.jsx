import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import PhaseSelection from './pages/PhaseSelection';
import Assessment from './pages/Assessment';
import AnxietyDashboard from './pages/AnxietyDashboard';
import CheckInModule from './pages/modules/anxiety/CheckInModule';
import BreathingModule from './pages/modules/anxiety/BreathingModule';
import GroundingModule from './pages/modules/anxiety/GroundingModule';
import ReframingModule from './pages/modules/anxiety/ReframingModule';
import Navbar from './components/Navbar';

function App() {
  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden">
      <div className="flex flex-col min-h-screen px-8 max-w-7xl mx-auto w-full">
        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/phase" element={<PhaseSelection />} />
          <Route path="/assessment" element={<Assessment />} />
          
          {/* Anxiety Dashboard & Modules */}
          <Route path="/modules/anxiety" element={<AnxietyDashboard />} />
          <Route path="/modules/anxiety/checkin" element={<CheckInModule />} />
          <Route path="/modules/anxiety/breathing" element={<BreathingModule />} />
          <Route path="/modules/anxiety/grounding" element={<GroundingModule />} />
          <Route path="/modules/anxiety/reframing" element={<ReframingModule />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
