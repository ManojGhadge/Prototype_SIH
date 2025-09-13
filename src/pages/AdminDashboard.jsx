import React, { useState, useEffect } from "react";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalAlumni: 0,
    activeMentors: 0,
    donations: 0,
    events: 0,
    growth: 0
  });

  const [recentActivity, setRecentActivity] = useState([]);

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
        totalAlumni: 1247,
        activeMentors: 324,
        donations: 45680,
        events: 18,
        growth: 12.5
      });
    }, 1000);

    // Simulate recent activity
    setRecentActivity([
      { id: 1, action: "New Alumni Registration", user: "Sarah Johnson", time: "2 min ago", type: "success" },
      { id: 2, action: "Donation Received", user: "Michael Chen", amount: "$500", time: "15 min ago", type: "donation" },
      { id: 3, action: "Event Created", user: "Admin", event: "Tech Talk 2024", time: "1 hour ago", type: "info" },
      { id: 4, action: "Mentorship Match", user: "David Wilson", mentee: "Emma Brown", time: "2 hours ago", type: "success" },
      { id: 5, action: "Profile Updated", user: "Lisa Garcia", time: "3 hours ago", type: "update" }
    ]);

    return () => clearTimeout(timer);
  }, []);

  const statCards = [
    { 
      title: "Total Alumni", 
      icon: "👥", 
      value: stats.totalAlumni.toLocaleString(),
      color: "from-blue-500 to-cyan-500",
      change: "+8.2%",
      trend: "up"
    },
    { 
      title: "Active Mentors", 
      icon: "🧑‍🏫", 
      value: stats.activeMentors,
      color: "from-green-500 to-emerald-500",
      change: "+12.5%",
      trend: "up"
    },
    { 
      title: "Donations Raised", 
      icon: "💰", 
      value: `$${stats.donations.toLocaleString()}`,
      color: "from-yellow-500 to-orange-500",
      change: "+23.1%",
      trend: "up"
    },
    { 
      title: "Upcoming Events", 
      icon: "🗓️", 
      value: stats.events,
      color: "from-purple-500 to-pink-500",
      change: "+5.2%",
      trend: "up"
    }
  ];

  const actionCards = [
    { 
      title: "Alumni Database", 
      icon: "📊", 
      desc: "Manage Alumni Records", 
      color: "from-indigo-500 to-purple-500",
      action: "Manage Database"
    },
    { 
      title: "Event Management", 
      icon: "🎉", 
      desc: "Create & Manage Events", 
      color: "from-pink-500 to-rose-500",
      action: "Manage Events"
    },
    { 
      title: "Fundraising", 
      icon: "💎", 
      desc: "Track Donations", 
      color: "from-emerald-500 to-teal-500",
      action: "View Fundraising"
    },
    { 
      title: "Analytics", 
      icon: "📈", 
      desc: "View Reports & Insights", 
      color: "from-orange-500 to-red-500",
      action: "View Analytics"
    },
    { 
      title: "Geo-Mapping", 
      icon: "🗺️", 
      desc: "Interactive Alumni Map", 
      color: "from-cyan-500 to-blue-500",
      action: "Open Map"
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
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div>
            <h1 style={{
              fontSize: '2.5rem',
              fontWeight: 'bold',
              color: 'white',
              marginBottom: '0.5rem',
              textShadow: '0 4px 8px rgba(0,0,0,0.3)'
            }}>
              Admin Dashboard 👨‍💻
            </h1>
            <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '1.125rem' }}>
              Welcome back! Here's your platform overview
            </p>
          </div>
          <div style={{
            background: 'rgba(255, 255, 255, 0.2)',
            padding: '1rem',
            borderRadius: '1rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>
              {stats.growth}%
            </div>
            <div style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.7)' }}>
              Growth Rate
            </div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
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

        {/* Recent Activity */}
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
            📋 Recent Activity
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {recentActivity.map((activity, index) => (
              <ActivityItem key={activity.id} {...activity} index={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, icon, value, color, change, trend, delay, parseGradient }) => {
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
        <div style={{ fontSize: '2.5rem' }}>{icon}</div>
        <div style={{
          background: `linear-gradient(135deg, ${gradient.from}, ${gradient.to})`,
          padding: '0.5rem',
          borderRadius: '0.5rem',
          fontSize: '0.75rem',
          fontWeight: 'bold',
          color: 'white'
        }}>
          {trend === 'up' ? '↗️' : '↘️'} {change}
        </div>
      </div>
      <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>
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

const ActivityItem = ({ action, user, time, type, amount, event, mentee, index }) => {
  const getTypeColor = (type) => {
    switch (type) {
      case 'success': return '#10b981';
      case 'donation': return '#f59e0b';
      case 'info': return '#3b82f6';
      case 'update': return '#8b5cf6';
      default: return '#6b7280';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'success': return '✅';
      case 'donation': return '💰';
      case 'info': return 'ℹ️';
      case 'update': return '📝';
      default: return '📋';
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
          width: '2rem',
          height: '2rem',
          borderRadius: '50%',
          background: getTypeColor(type),
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.875rem'
        }}>
          {getTypeIcon(type)}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ color: 'white', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.25rem' }}>
            {action}
          </div>
          <div style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.75rem' }}>
            {user} {amount && `• ${amount}`} {event && `• ${event}`} {mentee && `• ${mentee}`}
          </div>
        </div>
        <div style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.75rem' }}>
          {time}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;