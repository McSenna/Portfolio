import React, { useState, useEffect } from 'react';
import Header from './Header'
import Profile from './Profile';
import About from './About';
import Skills from './Skills';
import Projects from './Projects';
import Contact from './Contact';
import Footer from './Footer';
import Timeline from './Timeline';
import GitHubStats from './GitHubStats';
import Testimonials from './Testimonials';
import PerformanceMetrics from './PerformanceMetrics';
import InteractiveTerminal from './InteractiveTerminal';
import ParticleBackground from './ParticleBackground';
import FloatingActionButton from './FloatingActionButton';
import { ToastManager } from './ToastNotification';
import { PageLoader } from './LoadingSpinner';
import pfp from "/Tin1.jpg";

const Phrase = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const toggleTheme = () => {
    setDarkMode(!darkMode)
    if (!darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };
  
  useEffect(() => {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);
  
  if (isLoading) {
    return <PageLoader />;
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode ? 'bg-black' : 'bg-white'
    }`}>
      {/* Particle Background */}
      <ParticleBackground />
      
      {/* Twitter/Thread-Inspired Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Background */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            background: darkMode 
              ? 'linear-gradient(135deg, #1DA1F2 0%, #14171A 50%, #657786 100%)'
              : 'linear-gradient(135deg, #1DA1F2 0%, #E1E8ED 50%, #F7F9FA 100%)'
          }}
        />
        
        {/* Floating Twitter Elements */}
        <div 
          className="absolute w-32 h-32 rounded-full opacity-10 animate-float"
          style={{
            background: 'linear-gradient(135deg, #1DA1F2 0%, #14171A 50%, #657786 100%)',
            top: '20%',
            right: '10%',
            animationDelay: '0s'
          }}
        />
        <div 
          className="absolute w-24 h-24 rounded-full opacity-10 animate-bounce"
          style={{
            background: 'linear-gradient(135deg, #17BF63 0%, #1DA1F2 100%)',
            top: '60%',
            left: '15%',
            animationDelay: '1s'
          }}
        />
        <div 
          className="absolute w-20 h-20 rounded-full opacity-10 animate-wiggle"
          style={{
            background: 'linear-gradient(135deg, #FFAD1F 0%, #E0245E 100%)',
            bottom: '20%',
            right: '20%',
            animationDelay: '2s'
          }}
        />
        
        {/* Twitter Bird Icons */}
        <div className="absolute top-10 left-10 text-4xl opacity-5 animate-twitterPulse">
          🐦
        </div>
        <div className="absolute top-1/3 right-20 text-3xl opacity-5 animate-float">
          💬
        </div>
        <div className="absolute bottom-1/4 left-1/4 text-2xl opacity-5 animate-bounce">
          ⚡
        </div>
      </div>

      {/* Skip Link for Accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Main Content */}
      <div className="relative z-10">
        <Header 
          activeSection={activeSection} 
          darkMode={darkMode} 
          toggleTheme={toggleTheme} 
        />
        
        <main id="main-content" role="main">
          <Profile />
          <About profileImage={pfp} />
          <Skills />
          <Timeline />
          <Projects />
          <InteractiveTerminal />
          {/* <GitHubStats /> */}
         {/* // <Testimonials /> */}
          <PerformanceMetrics />
          <Contact />
        </main>
        
        <Footer />
      </div>

      {/* Floating Action Button */}
      <FloatingActionButton />
      
      {/* Toast Notifications */}
      <ToastManager />
    </div>
  );
};

export default Phrase;
