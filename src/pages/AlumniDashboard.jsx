import React, { useState, useEffect } from "react";

const AlumniDashboard = () => {
  const [stats, setStats] = useState({
    mentees: 0,
    sessions: 0,
    donations: 0,
    events: 0,
    badges: 0,
    rank: 0
  });

  const [recentMentees, setRecentMentees] = useState([]);

  // Alumni image URL
  const alumniImageUrl = "https://img.freepik.com/free-photo/portrait-young-handsome-man_23-2149022626.jpg";

  // Helper function to parse gradient colors
  const parseGradient = (colorString) => {
    const parts = colorString.split(' ');
    return {
      from: parts[1] || '#3b82f6',
      to: parts[3] || '#8b5cf6'
    };
  };

  // Simulate loading stats
  useEffect(() => {
    const timer = setTimeout(() => {
      setStats({
        mentees: 8,
        sessions: 24,
        donations: 2500,
        events: 12,
        badges: 7,
        rank: 15
      });
    }, 1000);

    // Simulate recent mentees
    setRecentMentees([
      { id: 1, name: "Sarah Johnson", field: "Computer Science", status: "active", lastSession: "2 days ago" },
      { id: 2, name: "Michael Chen", field: "Data Science", status: "active", lastSession: "1 week ago" },
      { id: 3, name: "Emma Brown", field: "Software Engineering", status: "completed", lastSession: "2 weeks ago" },
      { id: 4, name: "David Wilson", field: "AI/ML", status: "active", lastSession: "3 days ago" }
    ]);

    return () => clearTimeout(timer);
  }, []);

  const statCards = [
    { 
      title: "Active Mentees", 
      icon: "👥", 
      value: stats.mentees,
      color: "from-blue-500 to-cyan-500",
      change: "+2 this month"
    },
    { 
      title: "Sessions Completed", 
      icon: "🎯", 
      value: stats.sessions,
      color: "from-green-500 to-emerald-500",
      change: "+8 this month"
    },
    { 
      title: "Donations Made", 
      icon: "💰", 
      value: `$${stats.donations.toLocaleString()}`,
      color: "from-yellow-500 to-orange-500",
      change: "+$500 this month"
    },
    { 
      title: "Events Attended", 
      icon: "🎉", 
      value: stats.events,
      color: "from-purple-500 to-pink-500",
      change: "+3 this month"
    },
    { 
      title: "Badges Earned", 
      icon: "🏆", 
      value: stats.badges,
      color: "from-red-500 to-pink-500",
      change: "+1 this month"
    },
    { 
      title: "Leaderboard Rank", 
      icon: "📊", 
      value: `#${stats.rank}`,
      color: "from-indigo-500 to-purple-500",
      change: "↑ 3 positions"
    }
  ];

  const actionCards = [
    { 
      title: "My Profile", 
      icon: "👤", 
      desc: "Update your skills & experience", 
      color: "from-blue-500 to-cyan-500",
      action: "Edit Profile"
    },
    { 
      title: "Mentorship Hub", 
      icon: "🧑‍🏫", 
      desc: "Manage mentee relationships", 
      color: "from-green-500 to-emerald-500",
      action: "View Mentees"
    },
    { 
      title: "Events & Networking", 
      icon: "🎉", 
      desc: "Join or host events", 
      color: "from-purple-500 to-pink-500",
      action: "Browse Events"
    },
    { 
      title: "Make Donation", 
      icon: "💎", 
      desc: "Support education initiatives", 
      color: "from-yellow-500 to-orange-500",
      action: "Donate Now"
    },
    { 
      title: "Achievements", 
      icon: "🏆", 
      desc: "View your badges & progress", 
      color: "from-red-500 to-pink-500",
      action: "View Badges"
    },
    { 
      title: "Leaderboard", 
      icon: "📈", 
      desc: "See your ranking", 
      color: "from-indigo-500 to-purple-500",
      action: "View Ranking"
    }
  ];

  return (
    <div style={{
      minHeight: 'calc(100vh - 80px)', // Account for topbar height
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '2rem',
      margin: 0
    }}>
      {/* Header Section */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(20px)',
        borderRadius: '2rem',
        padding: '2rem',
        marginBottom: '2rem',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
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
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '50% 0 0 50%',
          transform: 'translateX(50%)'
        }}></div>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', position: 'relative', zIndex: 2 }}>
          <div style={{ flex: 1 }}>
            <h1 style={{
              fontSize: '2.5rem',
              fontWeight: 'bold',
              color: 'white',
              marginBottom: '0.5rem',
              textShadow: '0 4px 8px rgba(0,0,0,0.3)'
            }}>
              Alumni Dashboard 👨‍💼
            </h1>
            <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '1.125rem', marginBottom: '1rem' }}>
              Make a difference in students' lives through mentorship
            </p>
            <div style={{
              background: 'rgba(255, 255, 255, 0.2)',
              padding: '1rem',
              borderRadius: '1rem',
              display: 'inline-block'
            }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>
                {stats.rank}th
              </div>
              <div style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.7)' }}>
                Top Alumni
              </div>
            </div>
          </div>
          <div style={{
            width: '180px',
            height: '180px',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '4px solid rgba(255, 255, 255, 0.3)',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
            marginLeft: '2rem'
          }}>
            <img 
              src={alumniImageUrl} 
              alt="Alumni Profile" 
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
              background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)',
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '3.5rem',
              color: 'white'
            }}>
              👨‍💼
            </div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        {statCards.map((card, index) => (
          <StatCard key={index} {...card} delay={index * 100} parseGradient={parseGradient} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        {/* Action Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem'
        }}>
          {actionCards.map((card, index) => (
            <ActionCard key={index} {...card} delay={index * 100} parseGradient={parseGradient} />
          ))}
        </div>

        {/* Recent Mentees */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(20px)',
          borderRadius: '1.5rem',
          padding: '1.5rem',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
        }}>
          <h3 style={{
            fontSize: '1.25rem',
            fontWeight: 'bold',
            color: 'white',
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            👥 My Mentees
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {recentMentees.map((mentee, index) => (
              <MenteeItem key={mentee.id} {...mentee} index={index} />
            ))}
          </div>
          <button style={{
            width: '100%',
            marginTop: '1rem',
            padding: '0.75rem',
            background: 'rgba(255, 255, 255, 0.2)',
            color: 'white',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            borderRadius: '0.75rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(255, 255, 255, 0.3)';
            e.target.style.transform = 'scale(1.02)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(255, 255, 255, 0.2)';
            e.target.style.transform = 'scale(1)';
          }}>
            View All Mentees
          </button>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, icon, value, color, change, delay, parseGradient }) => {
  const gradient = parseGradient(color);
  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(20px)',
      borderRadius: '1.5rem',
      padding: '1.5rem',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      transition: 'all 0.3s ease',
      animationDelay: `${delay}ms`,
      cursor: 'pointer'
    }}
    onMouseEnter={(e) => {
      e.target.style.transform = 'translateY(-8px) scale(1.02)';
      e.target.style.boxShadow = '0 35px 70px -12px rgba(0, 0, 0, 0.4)';
    }}
    onMouseLeave={(e) => {
      e.target.style.transform = 'translateY(0) scale(1)';
      e.target.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.25)';
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div style={{ fontSize: '2rem' }}>{icon}</div>
        <div style={{
          background: `linear-gradient(135deg, ${gradient.from}, ${gradient.to})`,
          padding: '0.25rem 0.5rem',
          borderRadius: '0.5rem',
          fontSize: '0.75rem',
          fontWeight: 'bold',
          color: 'white'
        }}>
          {change}
        </div>
      </div>
      <div style={{ fontSize: '1.75rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>
        {value}
      </div>
      <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.875rem' }}>
        {title}
      </div>
    </div>
  );
};

const ActionCard = ({ title, icon, desc, color, action, delay, parseGradient }) => {
  const gradient = parseGradient(color);
  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(20px)',
      borderRadius: '1.5rem',
      padding: '1.5rem',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      transition: 'all 0.3s ease',
      cursor: 'pointer'
    }}
    onMouseEnter={(e) => {
      e.target.style.transform = 'translateY(-8px) scale(1.02)';
      e.target.style.boxShadow = '0 35px 70px -12px rgba(0, 0, 0, 0.4)';
    }}
    onMouseLeave={(e) => {
      e.target.style.transform = 'translateY(0) scale(1)';
      e.target.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.25)';
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div style={{ fontSize: '2.5rem' }}>{icon}</div>
        <div style={{
          width: '0.5rem',
          height: '2rem',
          background: `linear-gradient(135deg, ${gradient.from}, ${gradient.to})`,
          borderRadius: '0.25rem'
        }}></div>
      </div>
      <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>
        {title}
      </h3>
      <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.875rem', marginBottom: '1rem' }}>
        {desc}
      </p>
      <button style={{
        width: '100%',
        padding: '0.75rem',
        background: `linear-gradient(135deg, ${gradient.from}, ${gradient.to})`,
        color: 'white',
        border: 'none',
        borderRadius: '0.75rem',
        fontWeight: 'bold',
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
  );
};

const MenteeItem = ({ name, field, status, lastSession, index }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#10b981';
      case 'completed': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return '🟢';
      case 'completed': return '✅';
      default: return '⏸️';
    }
  };

  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.05)',
      borderRadius: '0.75rem',
      padding: '1rem',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      transition: 'all 0.3s ease'
    }}
    onMouseEnter={(e) => {
      e.target.style.background = 'rgba(255, 255, 255, 0.1)';
      e.target.style.transform = 'translateX(8px)';
    }}
    onMouseLeave={(e) => {
      e.target.style.background = 'rgba(255, 255, 255, 0.05)';
      e.target.style.transform = 'translateX(0)';
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{
          width: '2.5rem',
          height: '2.5rem',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold',
          fontSize: '0.875rem'
        }}>
          {name.split(' ').map(n => n[0]).join('')}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ color: 'white', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.25rem' }}>
            {name}
          </div>
          <div style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.75rem', marginBottom: '0.25rem' }}>
            {field}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.75rem' }}>{getStatusIcon(status)}</span>
            <span style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.75rem' }}>
              {lastSession}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlumniDashboard;