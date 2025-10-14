import React, { useState, useEffect, useRef } from 'react';

const InteractiveTerminal = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [command, setCommand] = useState('');
  const [history, setHistory] = useState([]);
  const [currentLine, setCurrentLine] = useState('');
  const terminalRef = useRef(null);

  const commands = {
    help: () => 'Available commands: about, skills, projects, contact, clear, theme, github, linkedin',
    about: () => 'I\'m Justin Valladolid, a passionate Front-End Developer with expertise in React, JavaScript, and modern web technologies.',
    skills: () => 'React, JavaScript, TypeScript, Node.js, HTML, CSS, Tailwind, Git, MongoDB, Express.js',
    projects: () => 'Check out my projects section below! I\'ve built e-commerce platforms, portfolio websites, and various web applications.',
    contact: () => 'You can reach me at justin@example.com or connect with me on social media!',
    clear: () => {
      setHistory([]);
      return '';
    },
    theme: () => {
      const darkMode = document.documentElement.classList.contains('dark');
      if (darkMode) {
        document.documentElement.classList.remove('dark');
        return 'Switched to light theme';
      } else {
        document.documentElement.classList.add('dark');
        return 'Switched to dark theme';
      }
    },
    github: () => {
      window.open('https://github.com/justinvalladolid', '_blank');
      return 'Opening GitHub profile...';
    },
    linkedin: () => {
      window.open('https://linkedin.com/in/justinvalladolid', '_blank');
      return 'Opening LinkedIn profile...';
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('terminal');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  useEffect(() => {
    if (isVisible) {
      const welcomeMessage = 'Welcome to Justin\'s Portfolio Terminal! Type "help" to see available commands.';
      setHistory([{ type: 'output', content: welcomeMessage }]);
    }
  }, [isVisible]);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmd) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    const output = commands[trimmedCmd] ? commands[trimmedCmd]() : `Command not found: ${cmd}. Type "help" for available commands.`;
    
    setHistory(prev => [
      ...prev,
      { type: 'input', content: cmd },
      { type: 'output', content: output }
    ]);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      if (command.trim()) {
        handleCommand(command);
        setCommand('');
      }
    }
  };

  const typeWriter = (text, callback) => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setCurrentLine(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
        callback();
      }
    }, 50);
  };

  if (!isVisible) return null;

  return (
    <section id="terminal" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold thread-text mb-4">
            Interactive Terminal
          </h2>
          <p className="text-lg thread-text-secondary">
            Type commands to explore my portfolio
          </p>
        </div>

        <div className="card-thread p-0 overflow-hidden">
          {/* Terminal Header */}
          <div className="bg-gray-800 px-4 py-3 flex items-center space-x-2 border-b border-thread-border">
            <div className="flex space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
            <div className="flex-1 text-center">
              <span className="text-sm text-gray-300">justin@portfolio:~$</span>
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              {isOpen ? '−' : '+'}
            </button>
          </div>

          {/* Terminal Content */}
          <div 
            ref={terminalRef}
            className="bg-black text-green-400 font-mono text-sm p-4 h-96 overflow-y-auto"
            style={{ fontFamily: 'Monaco, Consolas, "Courier New", monospace' }}
          >
            {history.map((item, index) => (
              <div key={index} className="mb-2">
                {item.type === 'input' ? (
                  <div className="flex items-center">
                    <span className="text-blue-400">justin@portfolio:~$</span>
                    <span className="ml-2">{item.content}</span>
                  </div>
                ) : (
                  <div className="text-gray-300 whitespace-pre-wrap">
                    {item.content}
                  </div>
                )}
              </div>
            ))}
            
            {/* Current Input Line */}
            <div className="flex items-center">
              <span className="text-blue-400">justin@portfolio:~$</span>
              <input
                type="text"
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                onKeyPress={handleKeyPress}
                className="ml-2 bg-transparent text-green-400 outline-none flex-1"
                placeholder="Type a command..."
                autoFocus
              />
              <span className="animate-blink">|</span>
            </div>
          </div>
        </div>

        {/* Quick Commands */}
        <div className="mt-6 flex flex-wrap gap-2 justify-center">
          {['help', 'about', 'skills', 'projects', 'contact', 'theme'].map((cmd) => (
            <button
              key={cmd}
              onClick={() => {
                setCommand(cmd);
                handleCommand(cmd);
                setCommand('');
              }}
              className="btn-thread text-sm px-3 py-1"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InteractiveTerminal;
