
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import StudentDashboard from "./pages/StudentDashboard";
import AlumniDashboard from "./pages/AlumniDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ProfilePage from "./pages/ProfilePage";
import EventsPage from "./pages/EventsPage";
import DonationPage from "./pages/DonationPage";
import LeaderboardPage from "./pages/LeaderboardPage";
import GeoMapPage from "./pages/GeoMapPage";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/student" element={<MainLayout role="student"><StudentDashboard /></MainLayout>} />
        <Route path="/student/mentorship" element={<MainLayout role="student"><div style={{padding: '2rem', textAlign: 'center'}}><h1>Find Mentor</h1><p>Mentorship functionality coming soon!</p></div></MainLayout>} />
        <Route path="/student/events" element={<MainLayout role="student"><EventsPage /></MainLayout>} />
        <Route path="/student/profile" element={<MainLayout role="student"><ProfilePage /></MainLayout>} />
        <Route path="/student/geomap" element={<MainLayout role="student"><GeoMapPage /></MainLayout>} />
        <Route path="/alumni" element={<MainLayout role="alumni"><AlumniDashboard /></MainLayout>} />
        <Route path="/alumni/mentorship" element={<MainLayout role="alumni"><div style={{padding: '2rem', textAlign: 'center'}}><h1>Mentorship Hub</h1><p>Mentorship management coming soon!</p></div></MainLayout>} />
        <Route path="/alumni/events" element={<MainLayout role="alumni"><EventsPage /></MainLayout>} />
        <Route path="/alumni/donations" element={<MainLayout role="alumni"><DonationPage /></MainLayout>} />
        <Route path="/alumni/leaderboard" element={<MainLayout role="alumni"><LeaderboardPage /></MainLayout>} />
        <Route path="/alumni/profile" element={<MainLayout role="alumni"><ProfilePage /></MainLayout>} />
        <Route path="/admin" element={<MainLayout role="admin"><AdminDashboard /></MainLayout>} />
        <Route path="/admin/alumni-db" element={<MainLayout role="admin"><div style={{padding: '2rem', textAlign: 'center'}}><h1>Alumni Database</h1><p>Database management coming soon!</p></div></MainLayout>} />
        <Route path="/admin/events" element={<MainLayout role="admin"><EventsPage /></MainLayout>} />
        <Route path="/admin/fundraising" element={<MainLayout role="admin"><DonationPage /></MainLayout>} />
        <Route path="/admin/analytics" element={<MainLayout role="admin"><div style={{padding: '2rem', textAlign: 'center'}}><h1>Analytics</h1><p>Analytics dashboard coming soon!</p></div></MainLayout>} />
        <Route path="/admin/geomap" element={<MainLayout role="admin"><GeoMapPage /></MainLayout>} />
        <Route path="/profile/:id" element={<MainLayout><ProfilePage /></MainLayout>} />
        <Route path="/events" element={<MainLayout><EventsPage /></MainLayout>} />
        <Route path="/donations" element={<MainLayout><DonationPage /></MainLayout>} />
        <Route path="/leaderboard" element={<MainLayout><LeaderboardPage /></MainLayout>} />
        <Route path="/geomap" element={<MainLayout><GeoMapPage /></MainLayout>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

const MainLayout = ({ children, role }) => (
  <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#000' }}>
    <Sidebar role={role} />
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <Topbar />
      <main style={{ flex: 1, overflow: 'auto', position: 'relative' }}>
        {children}
      </main>
    </div>
  </div>
);

export default App;
