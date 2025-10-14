import React, { useState, useEffect } from 'react';

const FloatingActionButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      setIsVisible(scrollTop > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const actions = [
    {
      icon: '🏠',
      label: 'Home',
      action: () => {
        document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
        setIsExpanded(false);
      }
    },
    {
      icon: '💼',
      label: 'Projects',
      action: () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        setIsExpanded(false);
      }
    },
    {
      icon: '📧',
      label: 'Contact',
      action: () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        setIsExpanded(false);
      }
    },
    {
      icon: '☀️',
      label: 'Theme',
      action: () => {
        const darkMode = document.documentElement.classList.contains('dark');
        if (darkMode) {
          document.documentElement.classList.remove('dark');
        } else {
          document.documentElement.classList.add('dark');
        }
        setIsExpanded(false);
      }
    }
  ];

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Action Items */}
      <div className={`absolute bottom-16 right-0 space-y-3 transition-all duration-300 ${
        isExpanded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}>
        {actions.map((action, index) => (
          <div
            key={index}
            className="flex items-center space-x-3 animate-threadSlide"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <span className="text-sm thread-text-secondary bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full">
              {action.label}
            </span>
            <button
              onClick={action.action}
              className="w-12 h-12 bg-twitter-primary hover:bg-twitter-highlight rounded-full flex items-center justify-center text-white text-xl transition-all duration-300 hover:scale-110 shadow-lg"
            >
              {action.icon}
            </button>
          </div>
        ))}
      </div>

      {/* Main FAB */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-full flex items-center justify-center text-white text-2xl transition-all duration-300 hover:scale-110 shadow-lg animate-glow"
      >
        {isExpanded ? '✕' : '⚡'}
      </button>

      {/* Backdrop */}
      {isExpanded && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[-1]"
          onClick={() => setIsExpanded(false)}
        />
      )}
    </div>
  );
};

export default FloatingActionButton;
