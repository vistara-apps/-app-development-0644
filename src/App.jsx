import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { TalentProvider } from './contexts/TalentContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import FindTalent from './pages/FindTalent';
import JobPostings from './pages/JobPostings';
import Outreach from './pages/Outreach';
import Settings from './pages/Settings';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Pricing from './pages/Pricing';

function App() {
  return (
    <Router>
      <AuthProvider>
        <TalentProvider>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/app" element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path="find-talent" element={<FindTalent />} />
              <Route path="jobs" element={<JobPostings />} />
              <Route path="outreach" element={<Outreach />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          </Routes>
        </TalentProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;