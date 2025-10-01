import React from 'react';

const Header = ({ activeSection, darkMode, toggleTheme }) => {
  return (
    <header className="sticky top-0 z-50 shadow-sm backdrop-blur bg-slate-50/80 dark:bg-slate-900/80">
      <nav className="flex justify-between items-center px-6 py-4 max-w-6xl mx-auto">
        <div className="logo">
          <h1 className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">PORTFOLIO</h1>
        </div>
        <div className="hidden md:flex gap-8">
          {['home', 'about', 'skills', 'projects', 'contact'].map((section) => (
            <a
              key={section}
              href={`#${section}`}
              className={`relative font-medium transition-colors duration-300
                ${activeSection === section
                  ? 'text-indigo-600 dark:text-indigo-400'
                  : 'hover:text-indigo-600 dark:hover:text-indigo-400'}`}
            >
              <span className="capitalize">{section}</span>
              <span
                className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 dark:bg-indigo-400 transition-all duration-300
                 ${activeSection === section ? 'w-full' : ''}`}
              />
            </a>
          ))}
        </div>
        <button
          onClick={toggleTheme}
          className="text-2xl p-2 transition-transform hover:rotate-12"
          aria-label="Toggle dark mode"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </nav>
    </header>
  );
};

export default Header;