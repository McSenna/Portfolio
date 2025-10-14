import React, { useState } from 'react';

const ProjectCard = ({ project, isVisible }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group relative overflow-hidden rounded-2xl transition-all duration-500 hover:scale-105 hover-lift"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Card Background */}
      <div className="card-modern h-full">
        {/* Project Image/Preview */}
        <div className="relative h-48 overflow-hidden rounded-t-2xl mb-6">
          <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient || 'from-indigo-500 via-purple-500 to-pink-500'} transition-all duration-500 ${isHovered ? 'scale-110' : 'scale-100'}`} />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Project Icon */}
          <div className="absolute top-4 right-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-2xl">
            {project.icon || '🚀'}
          </div>

          {/* Live Demo Button */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
            <a
              href={project.liveUrl || "#"}
              className="px-6 py-3 bg-white/90 backdrop-blur-sm text-slate-800 font-semibold rounded-full hover:bg-white transition-all duration-300 transform translate-y-4 group-hover:translate-y-0"
            >
              View Live Demo
            </a>
          </div>
        </div>

        {/* Project Content */}
        <div className="p-6">
          {/* Project Title */}
          <h3 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300">
            {project.title}
          </h3>

          {/* Project Description */}
          <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
            {project.description}
          </p>

          {/* Technologies Used */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/50 dark:to-purple-900/50 text-indigo-700 dark:text-indigo-300 text-xs font-medium rounded-full border border-indigo-200 dark:border-indigo-700"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <a
              href={project.liveUrl || "#"}
              className="flex-1 px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-sm font-medium rounded-full text-center transition-all duration-300 hover:scale-105 hover:shadow-lg hover:from-pink-600 hover:to-purple-600"
            >
              Live Demo
            </a>
            <a
              href={project.githubUrl || "#"}
              className="flex-1 px-4 py-2 border-2 border-pink-500 text-pink-500 text-sm font-medium rounded-full text-center transition-all duration-300 hover:bg-pink-500 hover:text-white hover:scale-105 hover:shadow-lg"
            >
              GitHub
            </a>
          </div>
        </div>

        {/* Hover Effect Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </div>

      {/* Floating Elements */}
      <div className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 animate-pulse" />
      <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700 animate-pulse" style={{ animationDelay: '0.2s' }} />
    </div>
  );
};

export default ProjectCard;