import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const roles = [
  { label: "Student", value: "student", icon: "🎓", color: "from-blue-500 to-blue-600" },
  { label: "Alumni", value: "alumni", icon: "👨‍💼", color: "from-green-500 to-green-600" },
  { label: "Admin", value: "admin", icon: "👨‍💻", color: "from-purple-500 to-purple-600" },
];

const LoginPage = () => {
  const [email, setEmail] = useState("Manoj");
  const [password, setPassword] = useState("password123");
  const [role, setRole] = useState("student");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [currentView, setCurrentView] = useState("login"); // login, signup, forgot
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate loading for better UX
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (role === "student") navigate("/student");
    else if (role === "alumni") navigate("/alumni");
    else if (role === "admin") navigate("/admin");
    
    setIsLoading(false);
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate signup process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // After successful signup, redirect to appropriate dashboard
    if (role === "student") navigate("/student");
    else if (role === "alumni") navigate("/alumni");
    else if (role === "admin") navigate("/admin");
    
    setIsLoading(false);
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate password reset process
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    alert("Password reset link sent to your email!");
    setCurrentView("login");
    setIsLoading(false);
  };

  const handleSocialLogin = (provider) => {
    setIsLoading(true);
    
    // Simulate social login
    setTimeout(() => {
      if (role === "student") navigate("/student");
      else if (role === "alumni") navigate("/alumni");
      else if (role === "admin") navigate("/admin");
      setIsLoading(false);
    }, 1000);
  };

  const selectedRoleData = roles.find(r => r.value === role);

  return (
    <>
      <style>
        {`
          @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 0.3; }
            50% { transform: scale(1.1); opacity: 0.5; }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(180deg); }
          }
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          @keyframes bounce {
            0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
            40% { transform: translateY(-10px); }
            60% { transform: translateY(-5px); }
          }
        `}
      </style>
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
        position: 'relative',
        overflow: 'hidden'
      }}>
      {/* Animated Background Elements */}
      <div style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '-10rem',
          right: '-10rem',
          width: '24rem',
          height: '24rem',
          background: 'linear-gradient(45deg, #3b82f6, #8b5cf6)',
          borderRadius: '50%',
          filter: 'blur(3rem)',
          opacity: 0.3,
          animation: 'pulse 4s ease-in-out infinite'
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '-10rem',
          left: '-10rem',
          width: '24rem',
          height: '24rem',
          background: 'linear-gradient(45deg, #ec4899, #ef4444)',
          borderRadius: '50%',
          filter: 'blur(3rem)',
          opacity: 0.3,
          animation: 'pulse 4s ease-in-out infinite 2s'
        }}></div>
      </div>

      {/* Floating Particles */}
      <div style={{ position: 'absolute', inset: 0 }}>
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: '8px',
              height: '8px',
              background: 'rgba(255, 255, 255, 0.3)',
              borderRadius: '50%',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`
            }}
          ></div>
        ))}
      </div>

      <div style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: '28rem' }}>
        {/* Logo/Brand */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '6rem',
            height: '6rem',
            background: 'rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(10px)',
            borderRadius: '1.5rem',
            marginBottom: '1.5rem',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
          }}>
            <span style={{ fontSize: '3rem', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))' }}>🏫</span>
          </div>
          <h1 style={{
            fontSize: '3rem',
            fontWeight: 'bold',
            background: 'linear-gradient(45deg, #ffffff, #e0e7ff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '0.75rem',
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))'
          }}>
            EduConnect
          </h1>
          <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '1.125rem', fontWeight: '500' }}>
            Your Gateway to Success
          </p>
          <div style={{
            width: '6rem',
            height: '0.25rem',
            background: 'linear-gradient(45deg, #a855f7, #ec4899)',
            margin: '1rem auto 0',
            borderRadius: '9999px'
          }}></div>
        </div>

        {/* Login Form */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(20px)',
          borderRadius: '1.5rem',
          padding: '2rem',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          position: 'relative'
        }}>
          {/* Glow Effect */}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(45deg, rgba(168, 85, 247, 0.2), rgba(236, 72, 153, 0.2))',
            borderRadius: '1.5rem',
            filter: 'blur(20px)'
          }}></div>
          
          <div style={{ position: 'relative', zIndex: 10 }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <h2 style={{
                fontSize: '1.875rem',
                fontWeight: 'bold',
                color: 'white',
                marginBottom: '0.75rem',
                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))'
              }}>
                {currentView === "login" ? "Welcome Back!" : 
                 currentView === "signup" ? "Join EduConnect!" : 
                 "Reset Password"}
              </h2>
              <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '1.125rem' }}>
                {currentView === "login" ? "Sign in to your account" :
                 currentView === "signup" ? "Create your account" :
                 "Enter your email to reset password"}
              </p>
            </div>

            {/* Social Login Buttons */}
            {currentView === "login" && (
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
                  <button
                    type="button"
                    onClick={() => handleSocialLogin("google")}
                    disabled={isLoading}
                    style={{
                      flex: 1,
                      padding: '0.75rem',
                      borderRadius: '0.75rem',
                      border: '2px solid rgba(255, 255, 255, 0.2)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: 'white',
                      cursor: isLoading ? 'not-allowed' : 'pointer',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      fontSize: '0.875rem',
                      fontWeight: '500'
                    }}
                    onMouseEnter={(e) => {
                      if (!isLoading) {
                        e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                        e.target.style.borderColor = 'rgba(255, 255, 255, 0.4)';
                        e.target.style.transform = 'scale(1.02)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isLoading) {
                        e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                        e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                        e.target.style.transform = 'scale(1)';
                      }
                    }}
                  >
                    <span style={{ fontSize: '1.25rem' }}>🔍</span>
                    <span>Google</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSocialLogin("linkedin")}
                    disabled={isLoading}
                    style={{
                      flex: 1,
                      padding: '0.75rem',
                      borderRadius: '0.75rem',
                      border: '2px solid rgba(255, 255, 255, 0.2)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: 'white',
                      cursor: isLoading ? 'not-allowed' : 'pointer',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      fontSize: '0.875rem',
                      fontWeight: '500'
                    }}
                    onMouseEnter={(e) => {
                      if (!isLoading) {
                        e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                        e.target.style.borderColor = 'rgba(255, 255, 255, 0.4)';
                        e.target.style.transform = 'scale(1.02)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isLoading) {
                        e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                        e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                        e.target.style.transform = 'scale(1)';
                      }
                    }}
                  >
                    <span style={{ fontSize: '1.25rem' }}>💼</span>
                    <span>LinkedIn</span>
                  </button>
                </div>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.75rem', 
                  margin: '1rem 0',
                  color: 'rgba(255, 255, 255, 0.6)',
                  fontSize: '0.875rem'
                }}>
                  <div style={{ flex: 1, height: '1px', background: 'rgba(255, 255, 255, 0.2)' }}></div>
                  <span>or continue with email</span>
                  <div style={{ flex: 1, height: '1px', background: 'rgba(255, 255, 255, 0.2)' }}></div>
                </div>
              </div>
            )}

            <form onSubmit={currentView === "login" ? handleLogin : currentView === "signup" ? handleSignUp : handleForgotPassword} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Email Field */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ 
                  display: 'block', 
                  fontSize: '0.875rem', 
                  fontWeight: '500', 
                  color: 'rgba(255, 255, 255, 0.9)' 
                }}>Email Address</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      background: 'rgba(255, 255, 255, 0.1)',
                      border: `2px solid ${focusedField === 'email' ? '#a855f7' : 'rgba(255, 255, 255, 0.2)'}`,
                      borderRadius: '1rem',
                      color: 'white',
                      fontSize: '1rem',
                      outline: 'none',
                      transition: 'all 0.3s ease',
                      transform: focusedField === 'email' ? 'scale(1.02)' : 'scale(1)',
                      boxShadow: focusedField === 'email' ? '0 10px 25px rgba(168, 85, 247, 0.25)' : 'none'
                    }}
                    placeholder="Enter your email"
                    required
                  />
                  <div style={{
                    position: 'absolute',
                    right: '1rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'rgba(255, 255, 255, 0.6)',
                    fontSize: '1.2rem'
                  }}>
                    📧
                  </div>
                </div>
              </div>

              {/* Password Field - Only for login and signup */}
              {(currentView === "login" || currentView === "signup") && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ 
                    display: 'block', 
                    fontSize: '0.875rem', 
                    fontWeight: '500', 
                    color: 'rgba(255, 255, 255, 0.9)' 
                  }}>Password</label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      onFocus={() => setFocusedField('password')}
                      onBlur={() => setFocusedField(null)}
                      style={{
                        width: '100%',
                        padding: '1rem',
                        paddingRight: '3rem',
                        background: focusedField === 'password'
                          ? 'linear-gradient(90deg, #a855f7 0%, #6366f1 100%)'
                          : 'rgba(255, 255, 255, 0.08)',
                        border: `2px solid ${focusedField === 'password' ? '#6366f1' : 'rgba(255, 255, 255, 0.18)'}`,
                        borderRadius: '1rem',
                        color: 'white',
                        fontSize: '1rem',
                        outline: 'none',
                        transition: 'all 0.3s cubic-bezier(.4,2,.3,1)',
                        boxShadow: focusedField === 'password'
                          ? '0 0 0 4px rgba(99,102,241,0.15), 0 10px 25px rgba(99,102,241,0.15)'
                          : '0 2px 8px rgba(0,0,0,0.10)',
                        transform: 'scale(1)',
                        fontWeight: 500,
                        letterSpacing: '0.03em',
                        margin: 0,
                        boxSizing: 'border-box',
                        overflow: 'hidden',
                        position: 'relative',
                      }}
                      placeholder="Enter your password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      style={{
                        position: 'absolute',
                        right: '1rem',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        color: 'rgba(255, 255, 255, 0.6)',
                        fontSize: '1.2rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.color = 'white';
                        e.target.style.transform = 'translateY(-50%) scale(1.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.color = 'rgba(255, 255, 255, 0.6)';
                        e.target.style.transform = 'translateY(-50%) scale(1)';
                      }}
                    >
                      {showPassword ? '👁️' : '🙈'}
                    </button>
                  </div>
                </div>
              )}

              {/* Confirm Password Field - Only for signup */}
              {currentView === "signup" && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ 
                    display: 'block', 
                    fontSize: '0.875rem', 
                    fontWeight: '500', 
                    color: 'rgba(255, 255, 255, 0.9)' 
                  }}>Confirm Password</label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type="password"
                      onFocus={() => setFocusedField('confirmPassword')}
                      onBlur={() => setFocusedField(null)}
                      style={{
                        width: '100%',
                        padding: '1rem',
                        background: 'rgba(255, 255, 255, 0.1)',
                        border: `2px solid ${focusedField === 'confirmPassword' ? '#a855f7' : 'rgba(255, 255, 255, 0.2)'}`,
                        borderRadius: '1rem',
                        color: 'white',
                        fontSize: '1rem',
                        outline: 'none',
                        transition: 'all 0.3s ease',
                        transform: focusedField === 'confirmPassword' ? 'scale(1.02)' : 'scale(1)',
                        boxShadow: focusedField === 'confirmPassword' ? '0 10px 25px rgba(168, 85, 247, 0.25)' : 'none'
                      }}
                      placeholder="Confirm your password"
                      required
                    />
                    <div style={{
                      position: 'absolute',
                      right: '1rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'rgba(255, 255, 255, 0.6)',
                      fontSize: '1.2rem'
                    }}>
                      🔒
                    </div>
                  </div>
                </div>
              )}

              {/* Full Name Field - Only for signup */}
              {currentView === "signup" && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ 
                    display: 'block', 
                    fontSize: '0.875rem', 
                    fontWeight: '500', 
                    color: 'rgba(255, 255, 255, 0.9)' 
                  }}>Full Name</label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type="text"
                      onFocus={() => setFocusedField('fullName')}
                      onBlur={() => setFocusedField(null)}
                      style={{
                        width: '100%',
                        padding: '1rem',
                        background: 'rgba(255, 255, 255, 0.1)',
                        border: `2px solid ${focusedField === 'fullName' ? '#a855f7' : 'rgba(255, 255, 255, 0.2)'}`,
                        borderRadius: '1rem',
                        color: 'white',
                        fontSize: '1rem',
                        outline: 'none',
                        transition: 'all 0.3s ease',
                        transform: focusedField === 'fullName' ? 'scale(1.02)' : 'scale(1)',
                        boxShadow: focusedField === 'fullName' ? '0 10px 25px rgba(168, 85, 247, 0.25)' : 'none'
                      }}
                      placeholder="Enter your full name"
                      required
                    />
                    <div style={{
                      position: 'absolute',
                      right: '1rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'rgba(255, 255, 255, 0.6)',
                      fontSize: '1.2rem'
                    }}>
                      👤
                    </div>
                  </div>
                </div>
              )}

              {/* Role Selection */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <label style={{ 
                  display: 'block', 
                  fontSize: '0.875rem', 
                  fontWeight: '500', 
                  color: 'rgba(255, 255, 255, 0.9)' 
                }}>Select Your Role</label>
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(3, 1fr)', 
                  gap: '0.75rem' 
                }}>
                  {roles.map((r) => (
                    <button
                      key={r.value}
                      type="button"
                      onClick={() => setRole(r.value)}
                      style={{
                        padding: '1rem',
                        borderRadius: '1rem',
                        border: `2px solid ${role === r.value ? 'rgba(255, 255, 255, 0.5)' : 'rgba(255, 255, 255, 0.2)'}`,
                        background: role === r.value 
                          ? `linear-gradient(135deg, ${r.color.split(' ')[1]}, ${r.color.split(' ')[3]})`
                          : 'rgba(255, 255, 255, 0.1)',
                        color: role === r.value ? 'white' : 'rgba(255, 255, 255, 0.7)',
                        textAlign: 'center',
                        transition: 'all 0.3s ease',
                        transform: role === r.value ? 'scale(1.05)' : 'scale(1)',
                        boxShadow: role === r.value ? '0 10px 25px rgba(0, 0, 0, 0.3)' : 'none',
                        cursor: 'pointer'
                      }}
                      onMouseEnter={(e) => {
                        if (role !== r.value) {
                          e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                          e.target.style.borderColor = 'rgba(255, 255, 255, 0.4)';
                          e.target.style.color = 'white';
                          e.target.style.transform = 'scale(1.05)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (role !== r.value) {
                          e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                          e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                          e.target.style.color = 'rgba(255, 255, 255, 0.7)';
                          e.target.style.transform = 'scale(1)';
                        }
                      }}
                    >
                      <div style={{ fontSize: '1.875rem', marginBottom: '0.5rem', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}>
                        {r.icon}
                      </div>
                      <div style={{ fontSize: '0.875rem', fontWeight: '600' }}>{r.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                style={{
                  width: '100%',
                  padding: '1rem 1.5rem',
                  borderRadius: '1rem',
                  fontWeight: 'bold',
                  color: 'white',
                  border: 'none',
                  background: isLoading 
                    ? '#6b7280' 
                    : `linear-gradient(135deg, ${selectedRoleData?.color.split(' ')[1]}, ${selectedRoleData?.color.split(' ')[3]})`,
                  boxShadow: isLoading ? 'none' : '0 10px 25px rgba(0, 0, 0, 0.3)',
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  if (!isLoading) {
                    e.target.style.transform = 'scale(1.05)';
                    e.target.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.4)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isLoading) {
                    e.target.style.transform = 'scale(1)';
                    e.target.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.3)';
                  }
                }}
              >
                {isLoading ? (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
                    <div style={{
                      width: '1.5rem',
                      height: '1.5rem',
                      border: '2px solid rgba(255, 255, 255, 0.3)',
                      borderTop: '2px solid white',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite'
                    }}></div>
                    <span style={{ fontSize: '1.125rem' }}>
                      {currentView === "login" ? "Signing In..." :
                       currentView === "signup" ? "Creating Account..." :
                       "Sending Reset Link..."}
                    </span>
                  </div>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
                    <span style={{ fontSize: '1.125rem' }}>
                      {currentView === "login" ? "Sign In" :
                       currentView === "signup" ? "Create Account" :
                       "Send Reset Link"}
                    </span>
                    <span style={{ fontSize: '1.25rem', animation: 'bounce 1s infinite' }}>✨</span>
                  </div>
                )}
              </button>
            </form>

            {/* Navigation Links */}
            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
              {currentView === "login" && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.875rem' }}>
                    Don't have an account?{' '}
                    <button 
                      onClick={() => setCurrentView("signup")}
                      style={{ 
                        color: '#c084fc', 
                        fontWeight: '600', 
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '0.875rem',
                        transition: 'color 0.3s ease'
                      }}
                      onMouseEnter={(e) => e.target.style.color = 'white'}
                      onMouseLeave={(e) => e.target.style.color = '#c084fc'}
                    >
                      Sign Up
                    </button>
                  </p>
                  <button 
                    onClick={() => setCurrentView("forgot")}
                    style={{ 
                      color: '#c084fc', 
                      fontWeight: '600', 
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '0.875rem',
                      transition: 'color 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.color = 'white'}
                    onMouseLeave={(e) => e.target.style.color = '#c084fc'}
                  >
                    Forgot Password?
                  </button>
                </div>
              )}
              
              {currentView === "signup" && (
                <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.875rem' }}>
                  Already have an account?{' '}
                  <button 
                    onClick={() => setCurrentView("login")}
                    style={{ 
                      color: '#c084fc', 
                      fontWeight: '600', 
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '0.875rem',
                      transition: 'color 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.color = 'white'}
                    onMouseLeave={(e) => e.target.style.color = '#c084fc'}
                  >
                    Sign In
                  </button>
                </p>
              )}
              
              {currentView === "forgot" && (
                <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.875rem' }}>
                  Remember your password?{' '}
                  <button 
                    onClick={() => setCurrentView("login")}
                    style={{ 
                      color: '#c084fc', 
                      fontWeight: '600', 
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '0.875rem',
                      transition: 'color 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.color = 'white'}
                    onMouseLeave={(e) => e.target.style.color = '#c084fc'}
                  >
                    Back to Sign In
                  </button>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            gap: '0.5rem', 
            color: 'rgba(255, 255, 255, 0.5)', 
            fontSize: '0.875rem' 
          }}>
            <span>© 2024</span>
            <span style={{ width: '4px', height: '4px', background: 'rgba(255, 255, 255, 0.5)', borderRadius: '50%' }}></span>
            <span>EduConnect</span>
            <span style={{ width: '4px', height: '4px', background: 'rgba(255, 255, 255, 0.5)', borderRadius: '50%' }}></span>
            <span>All rights reserved</span>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default LoginPage;
