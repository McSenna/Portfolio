const ProjectCard = ({ project }) => {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
        <div className="h-48 bg-gradient-to-r from-indigo-500 to-purple-500"></div>
        <div className="p-6">
          <h3 className="text-xl font-semibold mb-4">{project.title}</h3>
          <p className="text-slate-600 dark:text-slate-300 mb-6">{project.description}</p>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag, i) => (
              <span
                key={i}
                className="text-xs px-3 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex gap-4">
            <a
              href="#"
              className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
            >
              View Live
            </a>
            <a
              href="#"
              className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    );
  };
  
  export default ProjectCard;