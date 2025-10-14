import React, { useState, useEffect } from 'react';
import ProjectCard from './ProjectCard';

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('projects');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const projectsList = [
    {
      title: 'E-Commerce Dashboard',
      description: 'A responsive admin dashboard for an e-commerce platform built with React, Redux, and Chart.js. Features real-time analytics, inventory management, and user management.',
      tags: ['React', 'Redux', 'Chart.js', 'Material-UI'],
      category: 'web',
      gradient: 'from-blue-500 via-purple-500 to-pink-500',
      icon: '📊',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'Weather App',
      description: 'A beautiful weather application that displays current conditions and forecasts using the OpenWeather API. Features location-based weather and 7-day forecasts.',
      tags: ['React', 'API', 'CSS3', 'Geolocation'],
      category: 'web',
      gradient: 'from-cyan-500 via-blue-500 to-indigo-500',
      icon: '🌤️',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'Task Management App',
      description: 'A Kanban-style task management application with drag-and-drop functionality. Built with React and Context API for state management.',
      tags: ['React', 'Context API', 'Styled Components', 'DnD'],
      category: 'web',
      gradient: 'from-green-500 via-teal-500 to-blue-500',
      icon: '📋',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'Portfolio Website',
      description: 'A modern, responsive portfolio website built with React and Tailwind CSS. Features dark mode, smooth animations, and glassmorphism design.',
      tags: ['React', 'Tailwind CSS', 'Framer Motion', 'Responsive'],
      category: 'web',
      gradient: 'from-purple-500 via-pink-500 to-red-500',
      icon: '💼',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'Philippine Medicinal Plants Database',
      description: 'Explore the rich heritage of Filipino traditional medicine through our comprehensive database of medicinal plants, their uses, and healing properties.',
      tags: ['React', 'Firebase', 'Authentication', 'Real-time'],
      category: 'web',
      gradient: 'from-indigo-500 via-purple-500 to-pink-500',
      icon: '💬',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'Recipe Finder',
      description: 'A recipe discovery app that helps users find recipes based on available ingredients. Features search, filtering, and favorite recipes.',
      tags: ['React', 'API', 'Search', 'Local Storage'],
      category: 'web',
      gradient: 'from-orange-500 via-red-500 to-pink-500',
      icon: '🍳',
      liveUrl: '#',
      githubUrl: '#'
    }
  ];

  const categories = [
    { id: 'all', label: 'All Projects', icon: '🌟' },
    { id: 'web', label: 'Web Apps', icon: '🌐' },
    { id: 'mobile', label: 'Mobile', icon: '📱' },
    { id: 'desktop', label: 'Desktop', icon: '💻' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projectsList 
    : projectsList.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="py-20 px-6 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-40 h-40 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-32 h-32 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <h2 className="text-4xl md:text-5xl font-light mb-4 text-slate-800 dark:text-slate-200">
            Projects
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            A showcase of my recent work and side projects
          </p>
        </div>

        {/* Filter Buttons */}
        <div className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-6 py-3 rounded-full transition-all duration-300 flex items-center gap-2 font-medium hover:scale-105 ${
                activeFilter === category.id
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg scale-105'
                  : 'glass-effect text-slate-700 dark:text-slate-300 hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-500 hover:text-white hover:shadow-md'
              }`}
            >
              <span className="icon-hover">{category.icon}</span>
              <span>{category.label}</span>
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredProjects.map((project, index) => (
            <div 
              key={index}
              className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <ProjectCard project={project} isVisible={isVisible} />
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="card-gradient max-w-2xl mx-auto p-8">
            <h3 className="text-2xl font-semibold mb-4 text-white">
              Interested in working together?
            </h3>
            <p className="text-white/90 mb-6">
              I'm always excited to work on new projects and collaborate with amazing people.
            </p>
            <a
              href="#contact"
              className="inline-block px-8 py-3 bg-white text-pink-500 font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:bg-pink-50"
            >
              Let's Talk
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;