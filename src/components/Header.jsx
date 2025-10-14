import React, { useState, useEffect } from 'react';

const Header = ({ activeSection, darkMode, toggleTheme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [notifications, setNotifications] = useState(3);
  const [showNotification, setShowNotification] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'about', label: 'About', icon: '👨‍💻' },
    { id: 'skills', label: 'Skills', icon: '⚡' },
    { id: 'projects', label: 'Projects', icon: '🚀' },
    { id: 'timeline', label: 'Timeline', icon: '📅' },
    { id: 'contact', label: 'Contact', icon: '💬' }
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Show notification after a delay
    const timer = setTimeout(() => {
      setShowNotification(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleNotificationClick = () => {
    setNotifications(0);
    setShowNotification(false);
    // Show toast notification
    if (window.showToast) {
      window.showToast('Notifications cleared!', 'success');
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-black/90 backdrop-blur-md border-b border-thread-border shadow-lg' 
        : 'bg-transparent'
    }`}>
      <nav className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        {/* Logo */}
        <div className={`logo transition-all duration-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
          <a href="#home" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-lg font-bold group-hover:scale-110 transition-transform duration-300">
              JV
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold thread-text group-hover:text-twitter-primary transition-colors duration-300">
                Justin Valladolid
              </h1>
              <div className="flex items-center space-x-2">
                <p className="text-xs thread-text-secondary">@justinvalladolid</p>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-green-400">Online</span>
                </div>
              </div>
            </div>
          </a>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-2">
          {navItems.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`relative font-medium transition-all duration-300 text-sm px-4 py-2 rounded-full group
                ${activeSection === item.id
                  ? 'text-white bg-twitter-primary shadow-lg'
                  : 'text-thread-text-secondary hover:text-white hover:bg-thread-hover'}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <span className="flex items-center space-x-2">
                <span className="text-base group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </span>
                <span className="hidden xl:block">{item.label}</span>
              </span>
              {activeSection === item.id && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-twitter-primary rounded-full animate-pulse" />
              )}
            </a>
          ))}
        </div>

        {/* Right Side Actions */}
        <div className={`flex items-center gap-3 transition-all duration-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}>
          {/* Social Links */}
          <div className="hidden md:flex items-center gap-2">
            <a
              href="https://github.com/justinvalladolid"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-thread-secondary hover:bg-twitter-primary transition-all duration-300 hover:scale-110 relative group"
              aria-label="GitHub"
            >
              <span className="text-lg">🐙</span>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>
            <a
              href="https://linkedin.com/in/justinvalladolid"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-thread-secondary hover:bg-blue-600 transition-all duration-300 hover:scale-110"
              aria-label="LinkedIn"
            >
              <span className="text-lg">💼</span>
            </a>
            <a
              href="https://twitter.com/justinvalladolid"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-thread-secondary hover:bg-twitter-primary transition-all duration-300 hover:scale-110 relative"
              aria-label="Twitter"
            >
              <span className="text-lg">🐦</span>
              {notifications > 0 && showNotification && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-bounce">
                  {notifications}
                </div>
              )}
            </a>
          </div>

          {/* Notification Bell */}
          <button
            onClick={handleNotificationClick}
            className="hidden md:block p-2 rounded-full bg-thread-secondary hover:bg-thread-hover transition-all duration-300 hover:scale-110 relative"
            aria-label="Notifications"
          >
            <span className="text-lg">🔔</span>
            {notifications > 0 && showNotification && (
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
                {notifications}
              </div>
            )}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-thread-secondary hover:bg-thread-hover transition-all duration-300 hover:scale-110 group"
            aria-label="Toggle dark mode"
          >
            <span className="text-lg group-hover:rotate-180 transition-transform duration-500">
              {darkMode ? '☀️' : '🌙'}
            </span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-full bg-thread-secondary hover:bg-thread-hover transition-all duration-300 hover:scale-110"
            aria-label="Toggle menu"
          >
            <div className="w-5 h-5 flex flex-col justify-center items-center">
              <span className={`block w-4 h-0.5 bg-thread-text transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-0.5' : ''}`} />
              <span className={`block w-4 h-0.5 bg-thread-text transition-all duration-300 mt-1 ${isMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-4 h-0.5 bg-thread-text transition-all duration-300 mt-1 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`lg:hidden bg-black/95 backdrop-blur-md border-t border-thread-border transition-all duration-300 ${
        isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
      }`}>
        <div className="px-6 py-4 space-y-2">
          {navItems.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setIsMenuOpen(false)}
              className={`flex items-center space-x-3 font-medium transition-all duration-300 py-3 px-4 rounded-lg text-sm group
                ${activeSection === item.id
                  ? 'text-white bg-twitter-primary shadow-lg'
                  : 'text-thread-text-secondary hover:text-white hover:bg-thread-hover'}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <span className="text-lg group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </span>
              <span>{item.label}</span>
              {activeSection === item.id && (
                <div className="ml-auto w-2 h-2 bg-white rounded-full animate-pulse" />
              )}
            </a>
          ))}
          
          {/* Mobile Social Links */}
          <div className="flex items-center justify-center gap-4 pt-4 border-t border-thread-border">
            <a
              href="https://github.com/justinvalladolid"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-thread-secondary hover:bg-twitter-primary transition-all duration-300 hover:scale-110"
              aria-label="GitHub"
            >
              <span className="text-xl">🐙</span>
            </a>
            <a
              href="https://linkedin.com/in/justinvalladolid"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-thread-secondary hover:bg-blue-600 transition-all duration-300 hover:scale-110"
              aria-label="LinkedIn"
            >
              <span className="text-xl">💼</span>
            </a>
            <a
              href="https://twitter.com/justinvalladolid"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-thread-secondary hover:bg-twitter-primary transition-all duration-300 hover:scale-110"
              aria-label="Twitter"
            >
              <span className="text-xl">🐦</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;