import React from 'react';
import ProjectCard from './ProjectCard';

const Projects = () => {
  const projectsList = [
    {
      title: 'E-Commerce Dashboard',
      description: 'A responsive admin dashboard for an e-commerce platform built with React, Redux, and Chart.js.',
      tags: ['React', 'Redux', 'Chart.js']
    },
    {
      title: 'Weather App',
      description: 'A weather application that displays current conditions and forecasts using the OpenWeather API.',
      tags: ['React', 'API', 'CSS3']
    },
    {
      title: 'Task Management App',
      description: 'A Kanban-style task management application with drag-and-drop functionality.',
      tags: ['React', 'Context API', 'Styled Components']
    }
  ];

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 relative">
          Projects
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-indigo-600 dark:bg-indigo-400 mt-4"></span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsList.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;