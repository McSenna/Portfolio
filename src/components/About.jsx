import React, { useState, useEffect } from 'react';

const About = ({ profileImage }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('about');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('about');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const tabs = [
    { id: 'about', label: 'About', icon: '👨‍💻' },
    { id: 'experience', label: 'Experience', icon: '🚀' },
    { id: 'education', label: 'Education', icon: '🎓' }
  ];

  const stats = [
    { label: 'Projects Completed', value: '10+' },
    { label: 'Technologies Mastered', value: '8+' },
    { label: 'Years Learning', value: '2+' },
    { label: 'Happy Clients', value: '5+' }
  ];

  return (
    <section id="about" className="py-20 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <h2 className="text-4xl md:text-5xl font-light mb-4 text-slate-800 dark:text-slate-200">
            About Me
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Get to know the person behind the code
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Content */}
          <div className={`space-y-8 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            {/* Tab Navigation */}
            <div className="flex flex-wrap gap-2 mb-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-full transition-all duration-300 flex items-center gap-2 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="space-y-6">
              {activeTab === 'about' && (
                <div className="space-y-4">
                  <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                    Hello! I'm <span className="font-semibold text-indigo-600 dark:text-indigo-400">Justin Valladolid</span>, a passionate front-end developer with a love for creating beautiful, functional web experiences.
                  </p>
                  <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                    I specialize in modern web technologies and enjoy turning complex problems into simple, elegant solutions. When I'm not coding, you can find me exploring new technologies, reading tech blogs, or working on personal projects.
                  </p>
                </div>
              )}

              {activeTab === 'experience' && (
                <div className="space-y-4">
                  <div className="border-l-4 border-indigo-600 pl-6">
                    <h4 className="font-semibold text-lg">Frontend Development</h4>
                    <p className="text-slate-600 dark:text-slate-400">2022 - Present</p>
                    <p className="text-slate-700 dark:text-slate-300">Building responsive web applications with React, JavaScript, and modern CSS frameworks.</p>
                  </div>
                  <div className="border-l-4 border-purple-600 pl-6">
                    <h4 className="font-semibold text-lg">UI/UX Design</h4>
                    <p className="text-slate-600 dark:text-slate-400">2023 - Present</p>
                    <p className="text-slate-700 dark:text-slate-300">Creating intuitive user interfaces and improving user experience through thoughtful design.</p>
                  </div>
                </div>
              )}

              {activeTab === 'education' && (
                <div className="space-y-4">
                  <div className="border-l-4 border-pink-600 pl-6">
                    <h4 className="font-semibold text-lg">Bachelor of Science in Information Technology</h4>
                    <p className="text-slate-600 dark:text-slate-400">2022 - Present</p>
                    <p className="text-slate-700 dark:text-slate-300">Currently pursuing my degree with focus on web development and software engineering.</p>
                  </div>
                </div>
              )}
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">👤</span>
                </div>
                <div>
                  <p className="font-medium">Justin Valladolid</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Full Name</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">📧</span>
                </div>
                <div>
                  <p className="font-medium">catc.valladolid@gmail.com</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Email</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-pink-600 to-red-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">📍</span>
                </div>
                <div>
                  <p className="font-medium">Legazpi City, Albay</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Location</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="#"
                  className="w-full px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg text-center"
                >
                  Download Resume
                </a>
              </div>
            </div>
          </div>

          {/* Right Side - Profile Image & Stats */}
          <div className={`space-y-8 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            {/* Profile Image */}
            <div className="relative">
              <div className="w-80 h-80 mx-auto relative">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-full animate-pulse-glow" />
                <div className="absolute inset-2 bg-white dark:bg-slate-900 rounded-full" />
                <img 
                  src={profileImage} 
                  alt="Justin Valladolid" 
                  className="absolute inset-2 w-full h-full object-cover rounded-full border-4 border-white dark:border-slate-800" 
                />
                <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-2xl animate-float">
                  💻
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div 
                  key={stat.label}
                  className="card-modern text-center p-6"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;