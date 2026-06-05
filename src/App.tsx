import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Education } from './pages/Education';
import { Assessment } from './pages/Assessment';
import { Centers } from './pages/Centers';
import { DoctorLogin } from './pages/DoctorLogin';
import { DoctorDashboard } from './pages/DoctorDashboard';

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen selection:bg-primary-200">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/education" element={<Education />} />
            <Route path="/assessment" element={<Assessment />} />
            <Route path="/centers" element={<Centers />} />
            <Route path="/doctor/login" element={<DoctorLogin />} />
            <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
