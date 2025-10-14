import React, { useState, useEffect } from 'react';

const Profile = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  
  const roles = ["Front-End Developer", "React Specialist", "UI/UX Enthusiast", "Web Creator", "Code Artist"];
  const currentRole = roles[currentRoleIndex];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (isTyping && currentIndex < currentRole.length) {
      const timeout = setTimeout(() => {
        setCurrentText(prev => prev + currentRole[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    } else if (currentIndex === currentRole.length) {
      // Wait before starting to delete
      const timeout = setTimeout(() => {
        setIsTyping(false);
      }, 2000);
      return () => clearTimeout(timeout);
    } else if (!isTyping && currentIndex > 0) {
      // Delete text
      const timeout = setTimeout(() => {
        setCurrentText(prev => prev.slice(0, -1));
        setCurrentIndex(prev => prev - 1);
      }, 50);
      return () => clearTimeout(timeout);
    } else if (!isTyping && currentIndex === 0) {
      // Move to next role
      setCurrentRoleIndex(prev => (prev + 1) % roles.length);
      setIsTyping(true);
    }
  }, [currentIndex, currentRole, isTyping, roles.length]);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center text-center px-6 py-20 relative">
      <div className="max-w-6xl mx-auto">
        {/* Twitter-style Profile Card */}
        <div className={`card-thread max-w-2xl mx-auto mb-8 transition-all duration-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {/* Profile Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                JV
              </div>
              <div className="text-left">
                <h1 className="text-2xl font-bold thread-text">Justin Valladolid</h1>
                <p className="thread-text-secondary">@justinvalladolid</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <button className="btn-thread text-sm px-4 py-2">
                Follow
              </button>
            </div>
          </div>

          {/* Bio */}
          <div className="text-left mb-6">
            <p className="thread-text text-lg mb-4">
              🚀 Building the future of web experiences, one component at a time
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm">#React</span>
              <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">#JavaScript</span>
              <span className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm">#UI/UX</span>
              <span className="px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full text-sm">#WebDev</span>
            </div>
          </div>

          {/* Stats */}
          <div className="flex justify-between text-center border-t border-thread-border pt-4">
            <div>
              <div className="text-xl font-bold thread-text">50+</div>
              <div className="text-sm thread-text-secondary">Projects</div>
            </div>
            <div>
              <div className="text-xl font-bold thread-text">2+</div>
              <div className="text-sm thread-text-secondary">Years</div>
            </div>
            <div>
              <div className="text-xl font-bold thread-text">100%</div>
              <div className="text-sm thread-text-secondary">Passion</div>
            </div>
            <div>
              <div className="text-xl font-bold thread-text">∞</div>
              <div className="text-sm thread-text-secondary">Learning</div>
            </div>
          </div>
        </div>

        {/* Dynamic Role Display */}
        <div className={`mb-8 transition-all duration-600 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-6 border border-thread-border">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              <span className="gradient-text">I'm a</span>
            </h2>
            <div className="text-3xl sm:text-4xl md:text-5xl font-bold thread-text min-h-[4rem] flex items-center justify-center">
              {currentText}
              <span className="typing-cursor ml-1">|</span>
            </div>
            <p className="text-lg thread-text-secondary mt-4 max-w-2xl mx-auto">
              Crafting digital experiences that blend creativity with cutting-edge technology
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-600 delay-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <a
            href="#projects"
            className="btn-primary hover-lift flex items-center space-x-2"
          >
            <span>🚀</span>
            <span>View My Work</span>
          </a>
          
          <a
            href="#contact"
            className="btn-secondary hover-lift flex items-center space-x-2"
          >
            <span>💬</span>
            <span>Get In Touch</span>
          </a>
        </div>

        {/* Social Links */}
        <div className={`flex justify-center space-x-6 mt-8 transition-all duration-600 delay-400 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <a href="#" className="icon-hover text-2xl">🐙</a>
          <a href="#" className="icon-hover text-2xl">💼</a>
          <a href="#" className="icon-hover text-2xl">🐦</a>
          <a href="#" className="icon-hover text-2xl">📧</a>
        </div>

        {/* Scroll Indicator */}
        <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-600 delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <div className="flex flex-col items-center thread-text-secondary">
            <span className="text-xs mb-2 uppercase tracking-wider">Scroll</span>
            <div className="w-4 h-6 border border-thread-border rounded-full flex justify-center">
              <div className="w-0.5 h-2 bg-twitter-primary rounded-full mt-1 animate-bounce" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;