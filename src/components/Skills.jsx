import React, { useState, useEffect } from 'react';
import SkillBar from './SkillBar';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('skills');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const frontendSkills = [
    { name: 'React.js', percentage: 90, icon: '⚛️', color: 'from-blue-500 to-cyan-500' },
    { name: 'JavaScript', percentage: 85, icon: '🟨', color: 'from-yellow-500 to-orange-500' },
    { name: 'HTML5 & CSS3', percentage: 95, icon: '🌐', color: 'from-orange-500 to-red-500' },
    { name: 'Tailwind CSS', percentage: 80, icon: '🎨', color: 'from-cyan-500 to-blue-500' }
  ];
  
  const otherSkills = [
    { name: 'Git & GitHub', percentage: 90, icon: '📚', color: 'from-gray-600 to-gray-800' },
    { name: 'Responsive Design', percentage: 90, icon: '📱', color: 'from-green-500 to-emerald-500' },
    { name: 'UI/UX Principles', percentage: 80, icon: '✨', color: 'from-purple-500 to-pink-500' },
    { name: 'Testing', percentage: 70, icon: '🧪', color: 'from-indigo-500 to-purple-500' }
  ];

  const allSkills = [...frontendSkills, ...otherSkills];

  const languageIcons = [
    { 
      name: 'React', 
      icon: '⚛️', 
      color: 'bg-gradient-to-br from-blue-400 to-cyan-500',
      animation: 'floating-icon',
      delay: '0s'
    },
    { 
      name: 'JavaScript', 
      icon: '🟨', 
      color: 'bg-gradient-to-br from-yellow-400 to-orange-500',
      animation: 'bouncing-icon',
      delay: '0.2s'
    },
    { 
      name: 'HTML', 
      icon: '🌐', 
      color: 'bg-gradient-to-br from-orange-400 to-red-500',
      animation: 'wiggling-icon',
      delay: '0.4s'
    },
    { 
      name: 'CSS', 
      icon: '🎨', 
      color: 'bg-gradient-to-br from-cyan-400 to-blue-500',
      animation: 'floating-icon',
      delay: '0.6s'
    },
    { 
      name: 'Node.js', 
      icon: '🟢', 
      color: 'bg-gradient-to-br from-green-400 to-emerald-500',
      animation: 'rotating-icon',
      delay: '0.8s'
    },
    { 
      name: 'Python', 
      icon: '🐍', 
      color: 'bg-gradient-to-br from-blue-500 to-indigo-600',
      animation: 'bouncing-icon',
      delay: '1s'
    },
    { 
      name: 'Git', 
      icon: '📚', 
      color: 'bg-gradient-to-br from-gray-500 to-gray-700',
      animation: 'wiggling-icon',
      delay: '1.2s'
    },
    { 
      name: 'Figma', 
      icon: '🎨', 
      color: 'bg-gradient-to-br from-purple-400 to-pink-500',
      animation: 'floating-icon',
      delay: '1.4s'
    }
  ];

  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <h2 className="text-4xl md:text-5xl font-light mb-4 text-slate-800 dark:text-slate-200">
            Skills
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Technologies and tools I work with
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16">
          {allSkills.map((skill, index) => (
            <div 
              key={skill.name}
              className={`transition-all duration-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <SkillBar skill={skill} isVisible={isVisible} />
            </div>
          ))}
        </div>

        {/* Animated Language Icons */}
        <div className={`text-center transition-all duration-600 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <h3 className="text-2xl font-semibold mb-8 gradient-text">
            Technologies & Tools
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-6 md:gap-8">
            {languageIcons.map((lang, index) => (
              <div 
                key={lang.name}
                className="icon-container group cursor-pointer flex flex-col items-center"
                style={{ 
                  transitionDelay: `${index * 0.1}s`,
                  animationDelay: lang.delay
                }}
              >
                <div className={`tech-icon ${lang.color} ${lang.animation} text-white text-xl md:text-2xl shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                  {lang.icon}
                </div>
                <span className="block mt-3 text-xs md:text-sm text-slate-600 dark:text-slate-400 font-medium group-hover:text-slate-800 dark:group-hover:text-slate-200 transition-colors duration-300 text-center">
                  {lang.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Skills */}
        <div className={`mt-16 transition-all duration-600 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="card-modern max-w-4xl mx-auto p-8 text-center">
            <h3 className="text-xl font-semibold mb-6 gradient-text">
              Additional Technologies
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {[
                'Node.js', 'Express', 'MongoDB', 'Firebase', 'Vite', 'Webpack',
                'Figma', 'Adobe XD', 'VS Code', 'Chrome DevTools', 'Postman', 'Netlify'
              ].map((tech, index) => (
                <span 
                  key={tech}
                  className="px-3 py-2 bg-gradient-to-r from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 text-slate-700 dark:text-slate-300 rounded-full text-xs md:text-sm font-medium hover:from-pink-500 hover:to-purple-500 hover:text-white transition-all duration-300 cursor-pointer hover:scale-105 shadow-sm hover:shadow-md text-center"
                  style={{ transitionDelay: `${index * 0.05}s` }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
