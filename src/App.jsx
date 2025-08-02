import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Homebase from './pages/Homebase';
import Identity from './pages/Identity';
import Curriculum from './pages/Curriculum';
import Admissions from './pages/Admissions';
import StudentWorld from './pages/StudentWorld';
import ExploreMoments from './pages/ExploreMoments';
import ReachUs from './pages/ReachUs';
import HelpDesk from './pages/HelpDesk';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-white">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Homebase />} />
              <Route path="/identity" element={<Identity />} />
              <Route path="/curriculum" element={<Curriculum />} />
              <Route path="/admissions" element={<Admissions />} />
              <Route path="/student-world" element={<StudentWorld />} />
              <Route path="/explore-moments" element={<ExploreMoments />} />
              <Route path="/reach-us" element={<ReachUs />} />
              <Route path="/helpdesk" element={<HelpDesk />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;