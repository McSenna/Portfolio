import React, { useState, useEffect } from 'react';
import pfp from "/Tin1.jpg";

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  
  const [activeSection, setActiveSection] = useState('home');
  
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
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('white');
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
  
  return (
    <div className={`min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 transition-colors duration-300`}>
      <header className="sticky top-0 z-50 shadow-sm backdrop-blur bg-slate-50/80 dark:bg-slate-900/80">
        <nav className="flex justify-between items-center px-6 py-4 max-w-6xl mx-auto">
          <div className="logo">
            <h1 className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">PORTFOLIO</h1>
          </div>
          <div className="hidden md:flex gap-8"> ``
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
      
      <main>
        <section id="home" className="min-h-[calc(100vh-4rem)] flex items-center justify-center text-center px-6 py-16">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-2 animate-fadeIn">Justin Valladolid</h1>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-indigo-600 dark:text-indigo-400 animate-fadeIn">Student</h2>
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
        
        <section id="about" className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-16 relative">
              About Me
              <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-indigo-600 dark:bg-indigo-400 mt-4"></span>
            </h2>
            <div className="flex flex-col lg:flex-row gap-12 items-center">
              <div className="flex-1">
                <p className="text-lg mb-6">
                  Hello! I'm Justin, a passionate student and web developer with a focus on creating dynamic and responsive web applications. I specialize in frontend development using React.js, HTML5, CSS3, and Tailwind CSS.
                </p>
                <p className="text-lg mb-6">
                  I enjoy solving complex problems and turning ideas into reality through elegant code. When I'm not coding, you can find me hiking, reading tech blogs, or experimenting with new web technologies.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                  <div>
                    <strong>Name:</strong> Justin Valladolid
                  </div>
                  <div>
                    <strong>Email:</strong> catc.valladolid@gmail.com
                  </div>
                  <div>
                    <strong>Location:</strong> Brgy 56 Taysan, Legazpi City, Albay
                  </div>
                  <div>
                    <a 
                      href="#" 
                      className="inline-block px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                    >
                      Download Resume
                    </a>
                  </div>
                </div>
              </div>
              <div className="flex-1 flex justify-center">
                <div className="w-64 h-64 rounded-full bg-gradient-to-r from-red-500 to-purple-500 shadow-xl">
                    <img src={pfp} alt="Jane Doe" className="w-full h-full object-cover rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </section>
        
        <section id="skills" className="py-20 px-6 bg-slate-100 dark:bg-slate-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-16 relative">
              Skills
              <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-indigo-600 dark:bg-indigo-400 mt-4"></span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-semibold text-center mb-8">Frontend</h3>
                <div className="space-y-6">
                  {[
                    { name: 'React.js', percentage: 90 },
                    { name: 'JavaScript', percentage: 85 },
                    { name: 'HTML5 & CSS3', percentage: 95 },
                    { name: 'Tailwind CSS', percentage: 80 }
                  ].map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="font-medium">{skill.name}</span>
                        <span>{skill.percentage}%</span>
                      </div>
                      <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-indigo-600 dark:bg-indigo-400 rounded-full transition-all duration-1000" 
                          style={{ width: `${skill.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-semibold text-center mb-8">Tools & Others</h3>
                <div className="space-y-6">
                  {[
                    { name: 'Git & GitHub', percentage: 85 },
                    { name: 'Responsive Design', percentage: 90 },
                    { name: 'UI/UX Principles', percentage: 75 },
                    { name: 'Jest & Testing', percentage: 70 }
                  ].map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="font-medium">{skill.name}</span>
                        <span>{skill.percentage}%</span>
                      </div>
                      <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-indigo-600 dark:bg-indigo-400 rounded-full transition-all duration-1000" 
                          style={{ width: `${skill.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        
        <section id="projects" className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-16 relative">
              Projects
              <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-indigo-600 dark:bg-indigo-400 mt-4"></span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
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
              ].map((project, index) => (
                <div 
                  key={index} 
                  className="bg-white dark:bg-slate-800 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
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
              ))}
            </div>
          </div>
        </section>
        
        <section id="contact" className="py-20 px-6 bg-slate-100 dark:bg-slate-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-16 relative">
              Contact Me
              <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-indigo-600 dark:bg-indigo-400 mt-4"></span>
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="text-2xl">📧</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Email</h3>
                    <p>catc.valladolid@example.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="text-2xl">📱</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Phone</h3>
                    <p>0981 - 043 - 0593</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="text-2xl">📍</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Location</h3>
                    <p>Brgy 56 Taysan Legazpi City</p>
                  </div>
                </div>
                <div className="flex gap-4 pt-4">
                  {['GitHub', 'LinkedIn', 'Twitter'].map((platform) => (
                    <a 
                      key={platform}
                      href="#" 
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded transition-all duration-300"
                    >
                      {platform}
                    </a>
                  ))}
                </div>
              </div>
              
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block font-medium mb-2">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    placeholder="Your Name" 
                    className="w-full px-4 py-3 rounded border border-slate-300 dark:border-slate-600 bg-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block font-medium mb-2">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    placeholder="Your Email" 
                    className="w-full px-4 py-3 rounded border border-slate-300 dark:border-slate-600 bg-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block font-medium mb-2">Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    placeholder="Your Message" 
                    rows="5"
                    className="w-full px-4 py-3 rounded border border-slate-300 dark:border-slate-600 bg-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 resize-y"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
      
      <footer className="py-8 px-6 text-center text-sm">
        <p>Created by : Justin Valladolid</p>
      </footer>
    </div>
  );
};

export default App;