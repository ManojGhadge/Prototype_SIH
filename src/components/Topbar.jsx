import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Topbar = () => {
  const [notificationCount, setNotificationCount] = useState(3);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();

  // Profile image URL (using student image as default)
  const profileImageUrl = "https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

  const handleSignOut = () => {
    // Clear any stored authentication data
    localStorage.removeItem('userRole');
    localStorage.removeItem('isAuthenticated');
    // Close dropdown
    setIsProfileOpen(false);
    // Navigate to login page
    navigate('/');
  };

  return (
    <header style={{
      width: '100%',
      height: '80px',
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid #e5e7eb',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 1.5rem',
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 50
    }}>
      {/* Left Section */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ display: 'none' }}>
          <h1 style={{
            fontSize: '1.25rem',
            fontWeight: 'bold',
            background: 'linear-gradient(to right, #2563eb, #7c3aed)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Digital Alumni Engagement & Management
          </h1>
          <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>Connecting minds, building futures</p>
        </div>
      </div>

      {/* Center Section - Search */}
      <div style={{ display: 'none', flex: 1, maxWidth: '28rem', margin: '0 2rem' }}>
        <div style={{ position: 'relative' }}>
          <input
            type="text"
            placeholder="Search mentors, events, or opportunities..."
            style={{
              width: '100%',
              padding: '0.5rem 1rem 0.5rem 2.5rem',
              background: '#f3f4f6',
              borderRadius: '9999px',
              border: 'none',
              outline: 'none',
              fontSize: '0.875rem',
              transition: 'all 0.3s ease'
            }}
            onFocus={(e) => {
              e.target.style.background = 'white';
              e.target.style.boxShadow = '0 0 0 2px #3b82f6';
            }}
            onBlur={(e) => {
              e.target.style.background = '#f3f4f6';
              e.target.style.boxShadow = 'none';
            }}
          />
          <div style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }}>
            <span style={{ color: '#9ca3af' }}>🔍</span>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {/* Notifications */}
        <div style={{ position: 'relative' }}>
          <button style={{
            position: 'relative',
            padding: '0.5rem',
            color: '#6b7280',
            background: 'transparent',
            border: 'none',
            borderRadius: '50%',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.color = '#2563eb';
            e.target.style.background = '#dbeafe';
            e.target.style.transform = 'scale(1.1)';
          }}
          onMouseLeave={(e) => {
            e.target.style.color = '#6b7280';
            e.target.style.background = 'transparent';
            e.target.style.transform = 'scale(1)';
          }}>
            <span style={{ fontSize: '1.25rem' }}>🔔</span>
            {notificationCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-0.25rem',
                right: '-0.25rem',
                background: '#ef4444',
                color: 'white',
                fontSize: '0.75rem',
                borderRadius: '50%',
                height: '1.25rem',
                width: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                animation: 'pulse 2s infinite'
              }}>
                {notificationCount}
              </span>
            )}
          </button>
        </div>

        {/* Messages */}
        <button style={{
          position: 'relative',
          padding: '0.5rem',
          color: '#6b7280',
          background: 'transparent',
          border: 'none',
          borderRadius: '50%',
          cursor: 'pointer',
          transition: 'all 0.3s ease'
        }}
        onMouseEnter={(e) => {
          e.target.style.color = '#10b981';
          e.target.style.background = '#d1fae5';
          e.target.style.transform = 'scale(1.1)';
        }}
        onMouseLeave={(e) => {
          e.target.style.color = '#6b7280';
          e.target.style.background = 'transparent';
          e.target.style.transform = 'scale(1)';
        }}>
          <span style={{ fontSize: '1.25rem' }}>💬</span>
          <span style={{
            position: 'absolute',
            top: '-0.25rem',
            right: '-0.25rem',
            background: '#10b981',
            color: 'white',
            fontSize: '0.75rem',
            borderRadius: '50%',
            height: '1rem',
            width: '1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <span style={{ width: '0.5rem', height: '0.5rem', background: 'white', borderRadius: '50%', animation: 'pulse 2s infinite' }}></span>
          </span>
        </button>

        {/* Profile Dropdown */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.5rem',
              borderRadius: '0.75rem',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#f3f4f6';
              e.target.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.transform = 'scale(1)';
            }}
          >
            <div style={{
              width: '2.5rem',
              height: '2.5rem',
              borderRadius: '50%',
              overflow: 'hidden',
              border: '2px solid rgba(255, 255, 255, 0.2)',
              boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)'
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
                background: 'linear-gradient(to right, #3b82f6, #7c3aed)',
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <span style={{ color: 'white', fontWeight: 'bold' }}>M</span>
              </div>
            </div>
            <div style={{ display: 'none', textAlign: 'left' }}>
              <p style={{ fontWeight: '600', color: '#1f2937' }}>Manoj</p>
              <p style={{ fontSize: '0.75rem', color: '#6b7280' }}>Student</p>
            </div>
            <span style={{ 
              color: '#9ca3af', 
              transform: isProfileOpen ? 'rotate(180deg)' : 'rotate(0deg)', 
              transition: 'transform 0.3s ease' 
            }}>
              ▼
            </span>
          </button>

          {/* Dropdown Menu */}
          {isProfileOpen && (
            <div style={{
              position: 'absolute',
              right: 0,
              marginTop: '0.5rem',
              width: '12rem',
              background: 'white',
              borderRadius: '0.75rem',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              border: '1px solid #e5e7eb',
              padding: '0.5rem 0',
              zIndex: 50,
              animation: 'fadeIn 0.3s ease'
            }}>
              <a href="#" style={{
                display: 'flex',
                alignItems: 'center',
                padding: '0.5rem 1rem',
                color: '#374151',
                textDecoration: 'none',
                transition: 'background-color 0.2s ease'
              }}
              onMouseEnter={(e) => e.target.style.background = '#f3f4f6'}
              onMouseLeave={(e) => e.target.style.background = 'transparent'}>
                <span style={{ marginRight: '0.75rem' }}>👤</span>
                My Profile
              </a>
              <a href="#" style={{
                display: 'flex',
                alignItems: 'center',
                padding: '0.5rem 1rem',
                color: '#374151',
                textDecoration: 'none',
                transition: 'background-color 0.2s ease'
              }}
              onMouseEnter={(e) => e.target.style.background = '#f3f4f6'}
              onMouseLeave={(e) => e.target.style.background = 'transparent'}>
                <span style={{ marginRight: '0.75rem' }}>⚙️</span>
                Settings
              </a>
              <a href="#" style={{
                display: 'flex',
                alignItems: 'center',
                padding: '0.5rem 1rem',
                color: '#374151',
                textDecoration: 'none',
                transition: 'background-color 0.2s ease'
              }}
              onMouseEnter={(e) => e.target.style.background = '#f3f4f6'}
              onMouseLeave={(e) => e.target.style.background = 'transparent'}>
                <span style={{ marginRight: '0.75rem' }}>📊</span>
                Analytics
              </a>
              <hr style={{ margin: '0.5rem 0', border: 'none', borderTop: '1px solid #e5e7eb' }} />
              <button 
                onClick={handleSignOut}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0.5rem 1rem',
                  color: '#dc2626',
                  background: 'transparent',
                  border: 'none',
                  width: '100%',
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s ease'
                }}
                onMouseEnter={(e) => e.target.style.background = '#fef2f2'}
                onMouseLeave={(e) => e.target.style.background = 'transparent'}>
                <span style={{ marginRight: '0.75rem' }}>🚪</span>
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;