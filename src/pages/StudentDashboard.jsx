import React, { useState, useEffect } from "react";

const StudentDashboard = () => {
  const [stats, setStats] = useState({
    mentors: 0,
    sessions: 0,
    events: 0,
    donations: 0
  });

  // Student image URL
  const studentImageUrl = "https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

  // Simulate loading stats
  useEffect(() => {
    const timer = setTimeout(() => {
      setStats({
        mentors: 12,
        sessions: 8,
        events: 15,
        donations: 3
      });
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const cards = [
    { 
      title: "Find Mentor", 
      icon: "🎯", 
      desc: "Connect with Alumni", 
      color: "from-blue-500 to-cyan-500",
      count: stats.mentors,
      action: "Browse Mentors"
    },
    { 
      title: "Upcoming Events", 
      icon: "🗓️", 
      desc: "Workshops & Webinars", 
      color: "from-purple-500 to-pink-500",
      count: stats.events,
      action: "View Events"
    },
    { 
      title: "My Sessions", 
      icon: "🧑‍🏫", 
      desc: "Track Progress", 
      color: "from-green-500 to-emerald-500",
      count: stats.sessions,
      action: "View Sessions"
    },
    { 
      title: "Donations", 
      icon: "💰", 
      desc: "Support Education", 
      color: "from-orange-500 to-red-500",
      count: stats.donations,
      action: "Learn More"
    },
    { 
      title: "Alumni Map", 
      icon: "🌍", 
      desc: "Global Network", 
      color: "from-indigo-500 to-purple-500",
      count: "2.5K+",
      action: "Explore Map"
    }
  ];

  return (
    <div style={{
      minHeight: 'calc(100vh - 80px)', // Account for topbar height
      background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
      padding: '2rem',
      margin: 0
    }}>
      {/* Header Section */}
      <div style={{
        background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
        color: 'white',
        padding: '2rem',
        borderRadius: '0 0 2rem 2rem',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        marginBottom: '2rem',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background Pattern */}
        <div style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '300px',
          height: '100%',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '50% 0 0 50%',
          transform: 'translateX(50%)'
        }}></div>
        
        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ flex: 1 }}>
              <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                Welcome back, Manoj! 👋
              </h1>
              <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '1.125rem', marginBottom: '1rem' }}>
                Ready to continue your learning journey?
              </p>
              <div style={{
                background: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(20px)',
                borderRadius: '1rem',
                padding: '1rem',
                display: 'inline-block'
              }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Day 42</div>
                <div style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.7)' }}>
                  Learning Streak
                </div>
              </div>
            </div>
            <div style={{
              width: '200px',
              height: '200px',
              borderRadius: '50%',
              overflow: 'hidden',
              border: '4px solid rgba(255, 255, 255, 0.3)',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
              marginLeft: '2rem'
            }}>
              <img 
                src={studentImageUrl} 
                alt="Student Profile" 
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
                background: 'linear-gradient(135deg, #10b981, #3b82f6)',
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '4rem',
                color: 'white'
              }}>
                👨‍🎓
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '1rem', 
          marginBottom: '2rem' 
        }}>
          <StatCard label="Mentors" value={stats.mentors} icon="👥" color="#3b82f6" />
          <StatCard label="Sessions" value={stats.sessions} icon="📚" color="#10b981" />
          <StatCard label="Events" value={stats.events} icon="🎉" color="#8b5cf6" />
          <StatCard label="Donations" value={stats.donations} icon="💝" color="#f59e0b" />
        </div>

        {/* Main Content Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '1.5rem', 
          marginBottom: '2rem' 
        }}>
          {cards.map((card, index) => (
            <Card key={index} {...card} delay={index * 100} />
          ))}
        </div>

        {/* Quick Actions */}
        <div style={{
          background: 'white',
          borderRadius: '1rem',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          padding: '1.5rem',
          marginBottom: '2rem'
        }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '1rem' }}>
            Quick Actions
          </h3>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
            gap: '1rem' 
          }}>
            <QuickAction icon="📞" label="Book Session" color="#3b82f6" />
            <QuickAction icon="📅" label="View Calendar" color="#10b981" />
            <QuickAction icon="💬" label="Messages" color="#8b5cf6" />
            <QuickAction icon="⚙️" label="Settings" color="#6b7280" />
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, icon, color }) => (
  <div style={{
    background: 'white',
    borderRadius: '0.75rem',
    padding: '1rem',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    borderLeft: `4px solid ${color}`,
    transition: 'all 0.3s ease'
  }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1f2937' }}>{value}</div>
        <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>{label}</div>
      </div>
      <div style={{ fontSize: '2rem' }}>{icon}</div>
    </div>
  </div>
);

const Card = ({ title, icon, desc, color, count, action, delay }) => (
  <div 
    style={{
      background: 'white',
      borderRadius: '1rem',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      transition: 'all 0.5s ease',
      cursor: 'pointer',
      overflow: 'hidden',
      animationDelay: `${delay}ms`
    }}
    onMouseEnter={(e) => {
      e.target.style.transform = 'scale(1.05)';
      e.target.style.boxShadow = '0 35px 70px -12px rgba(0, 0, 0, 0.4)';
    }}
    onMouseLeave={(e) => {
      e.target.style.transform = 'scale(1)';
      e.target.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.25)';
    }}
  >
    <div style={{ 
      height: '0.5rem', 
      background: `linear-gradient(135deg, ${color.split(' ')[1]}, ${color.split(' ')[3]})` 
    }}></div>
    <div style={{ padding: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div style={{ fontSize: '2.5rem', transition: 'transform 0.3s ease' }}>{icon}</div>
        <div style={{ 
          fontSize: '1.5rem', 
          fontWeight: 'bold', 
          background: `linear-gradient(135deg, ${color.split(' ')[1]}, ${color.split(' ')[3]})`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          {count}
        </div>
      </div>
      <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '0.5rem' }}>
        {title}
      </h3>
      <p style={{ color: '#6b7280', marginBottom: '1rem' }}>{desc}</p>
      <button style={{
        width: '100%',
        padding: '0.75rem',
        background: `linear-gradient(135deg, ${color.split(' ')[1]}, ${color.split(' ')[3]})`,
        color: 'white',
        borderRadius: '0.75rem',
        fontWeight: 'bold',
        border: 'none',
        cursor: 'pointer',
        transition: 'all 0.3s ease'
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = 'scale(1.05)';
        e.target.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.3)';
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = 'scale(1)';
        e.target.style.boxShadow = 'none';
      }}>
        {action}
      </button>
    </div>
  </div>
);

const QuickAction = ({ icon, label, color }) => (
  <button style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '1rem',
    background: '#f9fafb',
    borderRadius: '0.75rem',
    transition: 'all 0.3s ease',
    border: 'none',
    cursor: 'pointer'
  }}
  onMouseEnter={(e) => {
    e.target.style.transform = 'scale(1.05)';
    e.target.style.background = `${color}20`;
  }}
  onMouseLeave={(e) => {
    e.target.style.transform = 'scale(1)';
    e.target.style.background = '#f9fafb';
  }}>
    <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem', transition: 'transform 0.3s ease' }}>
      {icon}
    </div>
    <div style={{ fontSize: '0.875rem', fontWeight: '500', color: '#374151' }}>{label}</div>
  </button>
);

export default StudentDashboard;