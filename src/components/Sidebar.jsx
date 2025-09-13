import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const navItems = {
  student: [
    { name: "Dashboard", path: "/student", icon: "🏠", active: true },
    { name: "Find Mentor", path: "/student/mentorship", icon: "🎯" },
    { name: "Events", path: "/student/events", icon: "🗓️" },
    { name: "Profile", path: "/student/profile", icon: "👤" },
    { name: "GeoMap", path: "/student/geomap", icon: "🌍" },
  ],
  alumni: [
    { name: "Dashboard", path: "/alumni", icon: "🏠", active: true },
    { name: "Mentorship", path: "/alumni/mentorship", icon: "🧑‍🏫" },
    { name: "Events", path: "/alumni/events", icon: "🎉" },
    { name: "Donations", path: "/alumni/donations", icon: "💰" },
    { name: "Leaderboard", path: "/alumni/leaderboard", icon: "🏆" },
    { name: "Profile", path: "/alumni/profile", icon: "👤" },
  ],
  admin: [
    { name: "Dashboard", path: "/admin", icon: "🏠", active: true },
    { name: "Alumni DB", path: "/admin/alumni-db", icon: "👥" },
    { name: "Events", path: "/admin/events", icon: "📅" },
    { name: "Fundraising", path: "/admin/fundraising", icon: "💎" },
    { name: "Analytics", path: "/admin/analytics", icon: "📊" },
    { name: "GeoMap", path: "/admin/geomap", icon: "🗺️" },
  ],
};

const Sidebar = ({ role = "student" }) => {
  const [activeItem, setActiveItem] = useState("Dashboard");
  const navigate = useNavigate();

  // Image URLs
  const studentImageUrl = "https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const alumniImageUrl = "https://www.google.com/url?sa=i&url=https%3A%2F%2Fstock.adobe.com%2Fsearch%3Fk%3Dprofile&psig=AOvVaw3T519GcfNyzFtGb2NpdTPl&ust=1757789009489000&source=images&cd=vfe&opi=89978449&ved=0CBIQjRxqFwoTCJipvL_w048DFQAAAAAdAAAAABAf";
  
  const profileImageUrl = role === "student" ? studentImageUrl : alumniImageUrl;

  const handleItemClick = (itemName) => {
    setActiveItem(itemName);
  };

  const handleSignOut = () => {
    // Clear any stored authentication data
    localStorage.removeItem('userRole');
    localStorage.removeItem('isAuthenticated');
    // Navigate to login page
    navigate('/');
  };

  return (
    <aside style={{
      width: '18rem',
      background: 'linear-gradient(to bottom, #1f2937, #111827)',
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Pattern */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.05 }}>
        <div style={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          width: '100%', 
          height: '100%', 
          background: 'linear-gradient(to bottom right, #3b82f6, #8b5cf6)' 
        }}></div>
      </div>
      
      {/* Header */}
      <div style={{ position: 'relative', zIndex: 10, padding: '1.5rem', borderBottom: '1px solid #374151' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '2.5rem',
            height: '2.5rem',
            background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
            borderRadius: '0.75rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <span style={{ fontSize: '1.25rem' }}>🎓</span>
          </div>
          <div>
            <h1 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>EduConnect</h1>
            <p style={{ fontSize: '0.75rem', color: '#9ca3af', textTransform: 'capitalize' }}>{role} Portal</p>
          </div>
        </div>
      </div>

      {/* User Profile Section */}
      <div style={{ position: 'relative', zIndex: 10, padding: '1.5rem', borderBottom: '1px solid #374151' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '3rem',
            height: '3rem',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '2px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.3)'
          }}>
            <img 
              src={profileImageUrl} 
              alt="Profile" 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center'
              }}
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div style={{
              width: '100%',
              height: '100%',
              background: 'linear-gradient(to right, #10b981, #3b82f6)',
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <span style={{ color: 'white', fontWeight: 'bold', fontSize: '1.125rem' }}>M</span>
            </div>
          </div>
          <div>
            <h3 style={{ fontWeight: '600' }}>Manoj</h3>
            <p style={{ fontSize: '0.875rem', color: '#9ca3af' }}>{role} • Online</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ position: 'relative', zIndex: 10, flex: 1, padding: '1rem' }}>
        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {navItems[role]?.map((item, index) => (
            <li key={item.name}>
              <Link
                to={item.path}
                onClick={() => handleItemClick(item.name)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0.75rem 1rem',
                  borderRadius: '0.75rem',
                  transition: 'all 0.3s ease',
                  textDecoration: 'none',
                  color: activeItem === item.name ? 'white' : '#d1d5db',
                  background: activeItem === item.name 
                    ? 'linear-gradient(to right, #2563eb, #7c3aed)' 
                    : 'transparent',
                  boxShadow: activeItem === item.name ? '0 10px 25px rgba(0, 0, 0, 0.3)' : 'none',
                  transform: activeItem === item.name ? 'scale(1.02)' : 'scale(1)'
                }}
                onMouseEnter={(e) => {
                  if (activeItem !== item.name) {
                    e.target.style.background = '#374151';
                    e.target.style.color = 'white';
                    e.target.style.transform = 'scale(1.05)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeItem !== item.name) {
                    e.target.style.background = 'transparent';
                    e.target.style.color = '#d1d5db';
                    e.target.style.transform = 'scale(1)';
                  }
                }}
              >
                <span style={{ fontSize: '1.25rem', marginRight: '0.75rem' }}>
                  {item.icon}
                </span>
                <span style={{ fontWeight: '500' }}>{item.name}</span>
                {activeItem === item.name && (
                  <div style={{
                    marginLeft: 'auto',
                    width: '0.5rem',
                    height: '0.5rem',
                    background: 'white',
                    borderRadius: '50%',
                    animation: 'pulse 2s infinite'
                  }}></div>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div style={{ position: 'relative', zIndex: 10, padding: '1rem', borderTop: '1px solid #374151' }}>
        <div style={{
          background: 'linear-gradient(to right, rgba(37, 99, 235, 0.2), rgba(124, 58, 237, 0.2))',
          borderRadius: '0.75rem',
          padding: '1rem',
          marginBottom: '1rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: '2rem',
              height: '2rem',
              background: 'linear-gradient(to right, #fbbf24, #f97316)',
              borderRadius: '0.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <span style={{ fontSize: '0.875rem' }}>⚡</span>
            </div>
            <div>
              <p style={{ fontSize: '0.875rem', fontWeight: '600' }}>Daily Goal</p>
              <p style={{ fontSize: '0.75rem', color: '#9ca3af' }}>75% Complete</p>
            </div>
          </div>
          <div style={{ marginTop: '0.5rem', width: '100%', background: '#374151', borderRadius: '9999px', height: '0.5rem' }}>
            <div style={{
              background: 'linear-gradient(to right, #fbbf24, #f97316)',
              height: '0.5rem',
              borderRadius: '9999px',
              width: '75%'
            }}></div>
          </div>
        </div>
        
        {/* Sign Out Button */}
        <button
          onClick={handleSignOut}
          style={{
            width: '100%',
            padding: '0.75rem',
            background: 'linear-gradient(to right, #ef4444, #dc2626)',
            color: 'white',
            border: 'none',
            borderRadius: '0.75rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'scale(1.05)';
            e.target.style.boxShadow = '0 10px 25px rgba(239, 68, 68, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'scale(1)';
            e.target.style.boxShadow = 'none';
          }}
        >
          <span>🚪</span>
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;