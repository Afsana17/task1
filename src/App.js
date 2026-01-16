import React, { useState } from 'react';
import './App.css';

function App() {
  // Interactive Counter
  const [counter, setCounter] = useState(0);
  
  // Theme Manager
  const [themeColor, setThemeColor] = useState('#f0f7ff');
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  
  // Live Editor
  const [userInput, setUserInput] = useState('Welcome to StateFlow!');
  
  // Content Toggle
  const [showContent, setShowContent] = useState(true);
  
  // Interaction Analytics
  const [interactionCount, setInteractionCount] = useState(0);
  
  // Login State (NEW)
  const [loginData, setLoginData] = useState({
    username: '',
    password: ''
  });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginError, setLoginError] = useState('');
  
  // Feature toggle states
  const [activeFeatures, setActiveFeatures] = useState({
    counter: true,
    theming: true,
    editor: true,
    toggle: true,
    analytics: true,
    login: true  // NEW: Added login feature
  });

  // Professional color palette
  const themePalette = [
    '#f0f7ff', // Soft blue
    '#f8f0ff', // Soft purple
    '#f0fff4', // Mint green
    '#fff7f0', // Warm white
    '#fff0f0', // Soft pink
    '#f0fff0', // Pale green
  ];

  // Handle interactions with analytics
  const trackInteraction = (callback) => {
    setInteractionCount(prev => prev + 1);
    callback();
  };

  // Counter operations
  const handleCounter = (operation) => {
    trackInteraction(() => {
      if (operation === 'increment') setCounter(prev => prev + 1);
      else if (operation === 'decrement') setCounter(prev => prev - 1);
      else setCounter(0);
    });
  };
git
  // Theme operations
  const changeThemeColor = () => {
    trackInteraction(() => {
      const randomColor = themePalette[Math.floor(Math.random() * themePalette.length)];
      setThemeColor(randomColor);
    });
  };

  const toggleThemeMode = () => {
    trackInteraction(() => setIsDarkTheme(!isDarkTheme));
  };

  const toggleContent = () => {
    trackInteraction(() => setShowContent(!showContent));
  };

  // Toggle features
  const toggleFeature = (feature) => {
    setActiveFeatures(prev => ({
      ...prev,
      [feature]: !prev[feature]
    }));
    trackInteraction(() => {});
  };

  // NEW: Login Functions
  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData({
      ...loginData,
      [name]: value
    });
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    trackInteraction(() => {
      // Simple validation
      if (!loginData.username.trim()) {
        setLoginError('Please enter a username');
        return;
      }
      
      if (!loginData.password.trim()) {
        setLoginError('Please enter a password');
        return;
      }
      
      if (loginData.password.length < 3) {
        setLoginError('Password must be at least 3 characters');
        return;
      }
      
      // Simulate login success
      setIsLoggedIn(true);
      setLoginError('');
    });
  };

  const handleLogout = () => {
    trackInteraction(() => {
      setIsLoggedIn(false);
      setLoginData({ username: '', password: '' });
    });
  };

  // Professional styling
  const appTheme = {
    backgroundColor: isDarkTheme ? '#1a1b26' : themeColor,
    color: isDarkTheme ? '#d4d4d8' : '#2d3748',
    minHeight: '100vh',
    padding: '2rem',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  };

  const cardStyle = {
    backgroundColor: isDarkTheme ? '#24283b' : 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    borderRadius: '16px',
    padding: '2rem',
    boxShadow: isDarkTheme 
      ? '0 8px 32px rgba(0, 0, 0, 0.3)' 
      : '0 8px 32px rgba(149, 157, 165, 0.2)',
    marginBottom: '1.5rem',
    border: isDarkTheme ? '1px solid #3b4252' : '1px solid rgba(229, 231, 235, 0.5)',
    transition: 'all 0.3s ease',
  };

  const buttonBase = (color) => ({
    backgroundColor: color,
    color: 'white',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '10px',
    fontSize: '0.875rem',
    fontWeight: '600',
    cursor: 'pointer',
    margin: '0.5rem',
    transition: 'all 0.2s ease',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
  });

  const badgeStyle = (color) => ({
    backgroundColor: color + '20',
    color: color,
    padding: '0.25rem 0.75rem',
    borderRadius: '20px',
    fontSize: '0.75rem',
    fontWeight: '600',
    display: 'inline-block',
    marginLeft: '0.5rem',
  });

  return (
    <div className="App" style={appTheme}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        
        {/* Header */}
        <header style={{ textAlign: 'center', marginBottom: '3rem', padding: '2rem 0' }}>
          <div style={{ 
            fontSize: '3rem', 
            fontWeight: '800',
            background: isDarkTheme 
              ? 'linear-gradient(135deg, #b7b9c3 0%, #040304 100%)' 
              : 'linear-gradient(135deg, #b7b9c3 0%, #040304 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '0.5rem'
          }}>
          </div>
         
          
          {/* Feature toggles */}
          <div style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: '0.75rem', 
            justifyContent: 'center',
            marginBottom: '2rem'
          }}>
            {Object.entries(activeFeatures).map(([feature, isActive]) => (
              <button
                key={feature}
                onClick={() => toggleFeature(feature)}
                style={{
                  ...buttonBase(isActive ? '#4a5568' : '#6b7280'),
                  padding: '0.5rem 1rem',
                  fontSize: '0.75rem',
                }}
              >
                {feature.charAt(0).toUpperCase() + feature.slice(1)}
                <span style={badgeStyle(isActive ? '#4a5568' : '#6b7280')}>
                  {isActive ? 'ON' : 'OFF'}
                </span>
              </button>
            ))}
          </div>
        </header>

        {/* Main Content Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', 
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          
          {/* Interactive Counter */}
          {activeFeatures.counter && (
            <div style={cardStyle}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div style={{ 
                  width: '48px',
                  height: '48px',
                  background: 'linear-gradient(135deg, #b7b9c3 0%, #040304 100%)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '1rem',
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '1.25rem'
                }}>
                  ①
                </div>
                <div>
                  <h2 style={{ margin: 0, color: isDarkTheme ? '#e4e4e7' : '#1f2937' }}>
                    Counter App
                  </h2>
                  <p style={{ 
                    margin: '0.25rem 0 0 0',
                    fontSize: '0.875rem',
                    color: isDarkTheme ? '#a1a1aa' : '#6b7280'
                  }}>
                    Basic state management
                  </p>
                </div>
              </div>
              
              <div style={{ textAlign: 'center', margin: '2rem 0' }}>
                <div style={{ 
                  fontSize: '5rem', 
                  fontWeight: '800',
                  color: counter > 0 ? '#4a5568' : counter < 0 ? '#c53030' : isDarkTheme ? '#a1a1aa' : '#6b7280',
                  margin: '1.5rem 0',
                  textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
                }}>
                  {counter}
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <button 
                    style={buttonBase('#272525')}
                    onClick={() => handleCounter('decrement')}
                    onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                    onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                  >
                    Decrease
                  </button>
                  
                  <button 
                    style={buttonBase('#6b7280')}
                    onClick={() => handleCounter('reset')}
                    onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                    onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                  >
                    Reset
                  </button>
                  
                  <button 
                    style={buttonBase('#1b1e1d')}
                    onClick={() => handleCounter('increment')}
                    onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                    onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                  >
                    Increase
                  </button>
                </div>
                
                
              </div>
            </div>
          )}

          {/* Dynamic Theming */}
          {activeFeatures.theming && (
            <div style={cardStyle}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div style={{ 
                  width: '48px',
                  height: '48px',
                  background: 'linear-gradient(135deg, #b7b9c3 0%, #040304 100%)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '1rem',
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '1.25rem'
                }}>
                  ②
                </div>
                <div>
                  <h2 style={{ margin: 0, color: isDarkTheme ? '#e4e4e7' : '#1f2937' }}>
                    Dynamic Theming
                  </h2>
                  <p style={{ 
                    margin: '0.25rem 0 0 0',
                    fontSize: '0.875rem',
                    color: isDarkTheme ? '#a1a1aa' : '#6b7280'
                  }}>
                    Live style updates
                  </p>
                </div>
              </div>
              
              <div style={{ textAlign: 'center' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                  <button 
                    style={{...buttonBase('#4e4c51'), width: '100%', padding: '1rem' }}
                    onClick={changeThemeColor}
                    onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                    onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                  >
                    Change Theme Color
                  </button>
                  
                  <button 
                    style={{
                      ...buttonBase(isDarkTheme ? '#4a5568' : '#1f2937'),
                      width: '100%',
                      padding: '1rem'
                    }}
                    onClick={toggleThemeMode}
                    onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                    onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                  >
                    {isDarkTheme ? 'Light Mode' : 'Dark Mode'}
                  </button>
                </div>
                
                <div style={{ 
                  backgroundColor: isDarkTheme ? 'rgba(0,0,0,0.2)' : 'rgba(243, 244, 246, 0.5)',
                  padding: '1.5rem',
                  borderRadius: '12px',
                  marginTop: '1rem'
                }}>
                  <p style={{ 
                    margin: '0 0 0.75rem 0',
                    fontSize: '0.875rem',
                    color: isDarkTheme ? '#a1a1aa' : '#6b7280',
                    textAlign: 'left'
                  }}>
                    <strong>Current Theme:</strong>
                  </p>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '1rem',
                    justifyContent: 'space-between'
                  }}>
                    <div style={{
                      width: '60px',
                      height: '60px',
                      backgroundColor: themeColor,
                      borderRadius: '10px',
                      border: `2px solid ${isDarkTheme ? '#3b4252' : '#e5e7eb'}`,
                      flexShrink: 0
                    }} />
                    <div style={{ flex: 1, textAlign: 'left' }}>
                      <div style={{
                        fontFamily: 'monospace',
                        fontSize: '0.875rem',
                        color: isDarkTheme ? '#a1a1aa' : '#6b7280',
                        marginBottom: '0.25rem'
                      }}>
                        {themeColor}
                      </div>
                      <div style={badgeStyle(isDarkTheme ? '#4a5568' : '#1f2937')}>
                        {isDarkTheme ? 'Dark Theme' : 'Light Theme'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Live Editor */}
          {activeFeatures.editor && (
            <div style={cardStyle}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div style={{ 
                  width: '48px',
                  height: '48px',
                  background: 'linear-gradient(135deg, #b7b9c3 0%, #040304 100%)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '1rem',
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '1.25rem'
                }}>
                  ③
                </div>
                <div>
                  <h2 style={{ margin: 0, color: isDarkTheme ? '#e4e4e7' : '#1f2937' }}>
                    Live Editor
                  </h2>
                  <p style={{ 
                    margin: '0.25rem 0 0 0',
                    fontSize: '0.875rem',
                    color: isDarkTheme ? '#a1a1aa' : '#6b7280'
                  }}>
                    Real-time content updates
                  </p>
                </div>
              </div>
              
              <div>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '0.75rem',
                  color: isDarkTheme ? '#d4d4d8' : '#374151',
                  fontWeight: '500',
                  fontSize: '0.875rem'
                }}>
                  Edit content in real-time:
                </label>
                
                <textarea
                  value={userInput}
                  onChange={(e) => {
                    setUserInput(e.target.value);
                    trackInteraction(() => {});
                  }}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    borderRadius: '10px',
                    border: `1px solid ${isDarkTheme ? '#3b4252' : '#d1d5db'}`,
                    backgroundColor: isDarkTheme ? '#1a1b26' : 'white',
                    color: isDarkTheme ? '#d4d4d8' : '#1f2937',
                    fontSize: '1rem',
                    minHeight: '120px',
                    resize: 'vertical',
                    fontFamily: 'inherit',
                    lineHeight: '1.5'
                  }}
                  placeholder="Type something here..."
                />
                
                <div style={{
                  marginTop: '1.5rem',
                  padding: '1.5rem',
                  backgroundColor: isDarkTheme ? 'rgba(0,0,0,0.2)' : '#f8fafc',
                  borderRadius: '10px',
                  borderLeft: `4px solid ${isDarkTheme ? '#4a5568' : '#242526'}`
                }}>
                  <p style={{ 
                    marginBottom: '0.75rem',
                    color: isDarkTheme ? '#94a3b8' : '#4b5563',
                    fontSize: '0.875rem',
                    fontWeight: '600'
                  }}>
                    Live Preview:
                  </p>
                  <p style={{
                    fontSize: '1rem',
                    color: isDarkTheme ? '#e4e4e7' : '#1f2937',
                    margin: 0,
                    lineHeight: '1.6',
                    minHeight: '1.5rem'
                  }}>
                    {userInput || 'Start typing above to see live updates...'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Content Toggle */}
          {activeFeatures.toggle && (
            <div style={cardStyle}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div style={{ 
                  width: '48px',
                  height: '48px',
                  background: 'linear-gradient(135deg, #b7b9c3 0%, #040304 100%)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '1rem',
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '1.25rem'
                }}>
                  ④
                </div>
                <div>
                  <h2 style={{ margin: 0, color: isDarkTheme ? '#e4e4e7' : '#1f2937' }}>
                    Content Toggle
                  </h2>
                  <p style={{ 
                    margin: '0.25rem 0 0 0',
                    fontSize: '0.875rem',
                    color: isDarkTheme ? '#a1a1aa' : '#6b7280'
                  }}>
                    Conditional rendering showcase
                  </p>
                </div>
              </div>
              
              <div style={{ textAlign: 'center' }}>
                <button 
                  style={{
                    ...buttonBase(showContent ? '#4a5568' : '#6b7280'),
                    width: '100%',
                    padding: '1rem',
                    marginBottom: '1.5rem'
                  }}
                  onClick={toggleContent}
                  onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                  onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  {showContent ? 'Hide Content' : 'Show Content'}
                </button>
                
                {showContent && (
                  <div style={{
                    padding: '2rem',
                    backgroundColor: isDarkTheme ? 'rgba(0,0,0,0.2)' : '#f0fdf4',
                    borderRadius: '12px',
                    border: `2px dashed ${isDarkTheme ? '#4a5568' : '#94cde2'}`,
                    animation: 'fadeIn 0.5s ease'
                  }}>
                    <h3 style={{ 
                      margin: '0 0 0.75rem 0',
                      color: isDarkTheme ? '#e4e4e7' : '#1f2937'
                    }}>
                      Content Visibility Control
                    </h3>
                    <p style={{
                      color: isDarkTheme ? '#a1a1aa' : '#6b7280',
                      margin: 0,
                      lineHeight: '1.6'
                    }}>
                      Hi, This is Afsana.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Interaction Analytics */}
          {activeFeatures.analytics && (
            <div style={cardStyle}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div style={{ 
                  width: '48px',
                  height: '48px',
                  background: 'linear-gradient(135deg, #b7b9c3 0%, #040304 100%)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '1rem',
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '1.25rem'
                }}>
                  ⑤
                </div>
                <div>
                  <h2 style={{ margin: 0, color: isDarkTheme ? '#e4e4e7' : '#1f2937' }}>
                    Interaction Analytics
                  </h2>
                  <p style={{ 
                    margin: '0.25rem 0 0 0',
                    fontSize: '0.875rem',
                    color: isDarkTheme ? '#a1a1aa' : '#6b7280'
                  }}>
                    Track user interactions
                  </p>
                </div>
              </div>
              
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: '4rem',
                  fontWeight: '800',
                  background: 'linear-gradient(135deg, #b7b9c3 0%, #040304 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  margin: '1.5rem 0'
                }}>
                  {interactionCount}
                </div>
                
                <p style={{
                  color: isDarkTheme ? '#a1a1aa' : '#6b7280',
                  fontSize: '1rem',
                  marginBottom: '1.5rem'
                }}>
                  Total interactions across all components
                </p>
                
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '1rem',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{
                    backgroundColor: isDarkTheme ? 'rgba(0,0,0,0.2)' : 'rgba(243, 244, 246, 0.5)',
                    padding: '1rem',
                    borderRadius: '10px'
                  }}>
                    <div style={{ 
                      fontSize: '0.875rem',
                      color: isDarkTheme ? '#a1a1aa' : '#6b7280',
                      marginBottom: '0.5rem'
                    }}>
                      Features Active
                    </div>
                    <div style={{ 
                      fontSize: '1.5rem',
                      fontWeight: 'bold',
                      color: isDarkTheme ? '#e4e4e7' : '#1f2937'
                    }}>
                      {Object.values(activeFeatures).filter(Boolean).length}/6
                    </div>
                  </div>
                  
                  <div style={{
                    backgroundColor: isDarkTheme ? 'rgba(0,0,0,0.2)' : 'rgba(243, 244, 246, 0.5)',
                    padding: '1rem',
                    borderRadius: '10px'
                  }}>
                    <div style={{ 
                      fontSize: '0.875rem',
                      color: isDarkTheme ? '#a1a1aa' : '#6b7280',
                      marginBottom: '0.5rem'
                    }}>
                      Current Theme
                    </div>
                    <div style={{ 
                      fontSize: '1.5rem',
                      fontWeight: 'bold',
                      color: isDarkTheme ? '#4a5568' : '#1f2937'
                    }}>
                      {isDarkTheme ? 'Dark' : 'Light'}
                    </div>
                  </div>
                </div>
                
      
              </div>
            </div>
          )}

          {/* NEW: Login UI Component */}
          {activeFeatures.login && (
            <div style={cardStyle}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div style={{ 
                  width: '48px',
                  height: '48px',
                  background: 'linear-gradient(135deg, #b7b9c3 0%, #040304 100%)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '1rem',
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '1.25rem'
                }}>
                  ⑥
                </div>
                <div>
                  <h2 style={{ margin: 0, color: isDarkTheme ? '#e4e4e7' : '#1f2937' }}>
                    Login UI
                  </h2>
                  <p style={{ 
                    margin: '0.25rem 0 0 0',
                    fontSize: '0.875rem',
                    color: isDarkTheme ? '#a1a1aa' : '#6b7280'
                  }}>
                    Form handling & validation
                  </p>
                </div>
              </div>
              
              {!isLoggedIn ? (
                <form onSubmit={handleLoginSubmit}>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ 
                      display: 'block', 
                      marginBottom: '0.5rem',
                      color: isDarkTheme ? '#d4d4d8' : '#374151',
                      fontWeight: '500',
                      fontSize: '0.875rem'
                    }}>
                      Username
                    </label>
                    <input
                      type="text"
                      name="username"
                      value={loginData.username}
                      onChange={handleLoginChange}
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        borderRadius: '10px',
                        border: `1px solid ${isDarkTheme ? '#3b4252' : '#d1d5db'}`,
                        backgroundColor: isDarkTheme ? '#1a1b26' : 'white',
                        color: isDarkTheme ? '#d4d4d8' : '#1f2937',
                        fontSize: '1rem'
                      }}
                      placeholder="Enter username"
                    />
                  </div>
                  
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ 
                      display: 'block', 
                      marginBottom: '0.5rem',
                      color: isDarkTheme ? '#d4d4d8' : '#374151',
                      fontWeight: '500',
                      fontSize: '0.875rem'
                    }}>
                      Password
                    </label>
                    <input
                      type="password"
                      name="password"
                      value={loginData.password}
                      onChange={handleLoginChange}
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        borderRadius: '10px',
                        border: `1px solid ${isDarkTheme ? '#3b4252' : '#d1d5db'}`,
                        backgroundColor: isDarkTheme ? '#1a1b26' : 'white',
                        color: isDarkTheme ? '#d4d4d8' : '#1f2937',
                        fontSize: '1rem'
                      }}
                      placeholder="Enter password"
                    />
                  </div>
                  
                  {loginError && (
                    <div style={{
                      padding: '0.875rem',
                      backgroundColor: '#fef2f2',
                      color: '#dc2626',
                      borderRadius: '10px',
                      marginBottom: '1.5rem',
                      fontSize: '0.875rem',
                      border: '1px solid #fecaca'
                    }}>
                      {loginError}
                    </div>
                  )}
                  
                  <button 
                    type="submit"
                    style={{
                      ...buttonBase('#4a5568'),
                      width: '100%',
                      padding: '1rem'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                    onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                  >
                    Login
                  </button>
                  
            
                </form>
              ) : (
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    padding: '2rem',
                    backgroundColor: isDarkTheme ? 'rgba(0,0,0,0.2)' : '#f0fdf4',
                    borderRadius: '12px',
                    marginBottom: '1.5rem'
                  }}>
                    <h3 style={{ 
                      margin: '0 0 0.5rem 0',
                      color: isDarkTheme ? '#e4e4e7' : '#1f2937',
                      fontSize: '1.5rem'
                    }}>
                      Welcome!
                    </h3>
                    <div style={{ 
                      fontSize: '1.25rem',
                      color: isDarkTheme ? '#a1a1aa' : '#4a5568',
                      marginBottom: '1rem'
                    }}>
                      Hello, <strong>{loginData.username}</strong>
                    </div>
                    <p style={{
                      color: isDarkTheme ? '#a1a1aa' : '#6b7280',
                      margin: 0,
                      lineHeight: '1.6',
                      fontSize: '0.875rem'
                    }}>
                      You have successfully logged in. This demonstrates form handling,
                      multiple inputs state management, and conditional rendering.
                    </p>
                  </div>
                  
                  <button 
                    onClick={handleLogout}
                    style={{
                      ...buttonBase('#6b7280'),
                      width: '100%',
                      padding: '1rem'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                    onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                  >
                    Logout
                  </button>
                </div>
              )}
              
           
            </div>
          )}
        </div>

        {/* Footer */}
        <footer style={{
          textAlign: 'center',
          padding: '2rem',
          borderTop: `1px solid ${isDarkTheme ? '#3b4252' : '#e5e7eb'}`,
          color: isDarkTheme ? '#94a3b8' : '#6b7280',
          fontSize: '0.875rem'
        }}>
          
        </footer>
      </div>
    </div>
  );
}

export default App;