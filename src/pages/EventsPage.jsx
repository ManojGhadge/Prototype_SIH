import React, { useState, useEffect } from "react";

const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [filter, setFilter] = useState('upcoming');

  useEffect(() => {
    // Simulate loading events
    const timer = setTimeout(() => {
      setEvents([
        { 
          id: 1, 
          name: "Tech Innovation Summit 2024", 
          date: "2024-09-25", 
          time: "10:00 AM",
          location: "Virtual Event",
          type: "Webinar",
          registered: false,
          attendees: 245,
          description: "Join industry leaders for insights on the latest tech trends",
          speaker: "Dr. Sarah Johnson",
          status: "upcoming"
        },
        { 
          id: 2, 
          name: "Alumni Networking Mixer", 
          date: "2024-10-05", 
          time: "6:00 PM",
          location: "Downtown Convention Center",
          type: "Networking",
          registered: true,
          attendees: 89,
          description: "Connect with fellow alumni and expand your professional network",
          speaker: "John Smith",
          status: "upcoming"
        },
        { 
          id: 3, 
          name: "Career Development Workshop", 
          date: "2024-10-15", 
          time: "2:00 PM",
          location: "Campus Auditorium",
          type: "Workshop",
          registered: false,
          attendees: 156,
          description: "Learn essential skills for career advancement",
          speaker: "Lisa Garcia",
          status: "upcoming"
        },
        { 
          id: 4, 
          name: "AI & Machine Learning Conference", 
          date: "2024-08-20", 
          time: "9:00 AM",
          location: "Tech Hub",
          type: "Conference",
          registered: true,
          attendees: 312,
          description: "Explore the future of artificial intelligence",
          speaker: "Dr. Michael Chen",
          status: "past"
        },
        { 
          id: 5, 
          name: "Startup Pitch Competition", 
          date: "2024-07-15", 
          time: "3:00 PM",
          location: "Innovation Lab",
          type: "Competition",
          registered: false,
          attendees: 78,
          description: "Watch alumni showcase their innovative startup ideas",
          speaker: "Emma Wilson",
          status: "past"
        }
      ]);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const filteredEvents = events.filter(event => {
    if (filter === 'upcoming') return event.status === 'upcoming';
    if (filter === 'past') return event.status === 'past';
    return event.registered;
  });

  const toggleRegistration = (eventId) => {
    setEvents(events.map(event => 
      event.id === eventId 
        ? { ...event, registered: !event.registered }
        : event
    ));
  };

  const getEventTypeColor = (type) => {
    switch (type) {
      case 'Webinar': return 'from-blue-500 to-cyan-500';
      case 'Networking': return 'from-green-500 to-emerald-500';
      case 'Workshop': return 'from-purple-500 to-pink-500';
      case 'Conference': return 'from-orange-500 to-red-500';
      case 'Competition': return 'from-yellow-500 to-orange-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getEventTypeIcon = (type) => {
    switch (type) {
      case 'Webinar': return '🎥';
      case 'Networking': return '🤝';
      case 'Workshop': return '🛠️';
      case 'Conference': return '🎤';
      case 'Competition': return '🏆';
      default: return '📅';
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '2rem'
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
              Events & Networking 🎉
            </h1>
            <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '1.125rem' }}>
              Connect, learn, and grow with the alumni community
            </p>
          </div>
          <div style={{
            background: 'rgba(255, 255, 255, 0.2)',
            padding: '1rem',
            borderRadius: '1rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>
              {events.filter(e => e.registered).length}
            </div>
            <div style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.7)' }}>
              Registered
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {[
            { key: 'upcoming', label: 'Upcoming Events', icon: '📅' },
            { key: 'registered', label: 'My Events', icon: '🎫' },
            { key: 'past', label: 'Past Events', icon: '📜' }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              style={{
                padding: '0.75rem 1.5rem',
                borderRadius: '1rem',
                border: 'none',
                background: filter === tab.key 
                  ? 'rgba(255, 255, 255, 0.3)' 
                  : 'rgba(255, 255, 255, 0.1)',
                color: 'white',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
              onMouseEnter={(e) => {
                if (filter !== tab.key) {
                  e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                }
              }}
              onMouseLeave={(e) => {
                if (filter !== tab.key) {
                  e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                }
              }}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Events Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.5rem' }}>
        {filteredEvents.map((event, index) => (
          <EventCard 
            key={event.id} 
            event={event} 
            index={index}
            onToggleRegistration={toggleRegistration}
            getEventTypeColor={getEventTypeColor}
            getEventTypeIcon={getEventTypeIcon}
          />
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(20px)',
          borderRadius: '1.5rem',
          padding: '3rem',
          textAlign: 'center',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📅</div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>
            No Events Found
          </h3>
          <p style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
            {filter === 'upcoming' ? 'No upcoming events scheduled' :
             filter === 'registered' ? 'You haven\'t registered for any events yet' :
             'No past events to display'}
          </p>
        </div>
      )}
    </div>
  );
};

const EventCard = ({ event, index, onToggleRegistration, getEventTypeColor, getEventTypeIcon }) => (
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
    {/* Event Type Badge */}
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      marginBottom: '1rem'
    }}>
      <div style={{
        background: `linear-gradient(135deg, ${getEventTypeColor(event.type).split(' ')[1]}, ${getEventTypeColor(event.type).split(' ')[3]})`,
        padding: '0.5rem',
        borderRadius: '0.75rem',
        fontSize: '1.5rem'
      }}>
        {getEventTypeIcon(event.type)}
      </div>
      <div style={{
        background: 'rgba(255, 255, 255, 0.2)',
        padding: '0.25rem 0.75rem',
        borderRadius: '1rem',
        fontSize: '0.75rem',
        fontWeight: 'bold',
        color: 'white'
      }}>
        {event.type}
      </div>
      <div style={{
        background: event.status === 'upcoming' ? '#10b981' : '#6b7280',
        padding: '0.25rem 0.75rem',
        borderRadius: '1rem',
        fontSize: '0.75rem',
        fontWeight: 'bold',
        color: 'white'
      }}>
        {event.status === 'upcoming' ? 'Upcoming' : 'Past'}
      </div>
    </div>

    {/* Event Details */}
    <h3 style={{
      fontSize: '1.25rem',
      fontWeight: 'bold',
      color: 'white',
      marginBottom: '0.5rem'
    }}>
      {event.name}
    </h3>
    
    <p style={{
      color: 'rgba(255, 255, 255, 0.7)',
      fontSize: '0.875rem',
      marginBottom: '1rem',
      lineHeight: '1.5'
    }}>
      {event.description}
    </p>

    {/* Event Info */}
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.875rem' }}>
        <span>📅</span>
        <span>{new Date(event.date).toLocaleDateString()} at {event.time}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.875rem' }}>
        <span>📍</span>
        <span>{event.location}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.875rem' }}>
        <span>👨‍🏫</span>
        <span>Speaker: {event.speaker}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.875rem' }}>
        <span>👥</span>
        <span>{event.attendees} attendees</span>
      </div>
    </div>

    {/* Registration Button */}
    <button
      onClick={() => onToggleRegistration(event.id)}
      style={{
        width: '100%',
        padding: '0.75rem',
        borderRadius: '0.75rem',
        border: 'none',
        fontWeight: 'bold',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        background: event.registered 
          ? 'rgba(255, 255, 255, 0.2)' 
          : `linear-gradient(135deg, ${getEventTypeColor(event.type).split(' ')[1]}, ${getEventTypeColor(event.type).split(' ')[3]})`,
        color: 'white'
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = 'scale(1.05)';
        e.target.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.3)';
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = 'scale(1)';
        e.target.style.boxShadow = 'none';
      }}
    >
      {event.registered ? '✅ Registered' : '🎫 Register Now'}
    </button>
  </div>
);

export default EventsPage;