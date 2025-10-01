import React from 'react';

const Profile = () => {
  return (
    <section id="home" className="min-h-[calc(100vh-4rem)] flex items-center justify-center text-center px-6 py-16">
      <div className="max-w-3xl">
        <h1 className="text-5xl md:text-6xl font-bold mb-2 animate-fadeIn">Justin Valladolid</h1>
        <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-indigo-600 dark:text-indigo-400 animate-fadeIn">Front-End Developer</h2>
        <p className="text-xl mb-8 max-w-2xl mx-auto animate-fadeIn">Building beautiful, responsive web experiences</p>
        <div className="flex gap-4 justify-center animate-fadeIn">
          <a
            href="#projects"
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-400 dark:hover:text-slate-900 font-medium rounded transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default Profile;