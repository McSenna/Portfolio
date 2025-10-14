import React, { useState, useEffect } from 'react';

const Timeline = () => {
  const [visibleItems, setVisibleItems] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const timelineData = [
    {
      id: 1,
      type: 'project',
      title: 'E-Commerce Platform',
      description: 'Built a full-stack e-commerce solution with React, Node.js, and MongoDB. Features include user authentication, payment processing, and admin dashboard.',
      date: '2024',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      likes: 42,
      retweets: 8,
      replies: 12,
      image: '🛒',
      status: 'completed'
    },
    {
      id: 2,
      type: 'achievement',
      title: 'React Certification',
      description: 'Completed Meta React Developer Certification! 🎉 Learned advanced React patterns, hooks, and best practices.',
      date: '2024',
      tags: ['React', 'Certification', 'Meta'],
      likes: 89,
      retweets: 23,
      replies: 15,
      image: '🏆',
      status: 'completed'
    },
    {
      id: 3,
      type: 'project',
      title: 'Portfolio Website',
      description: 'Created this responsive portfolio using modern web technologies. Features dark mode, smooth animations, and Twitter-inspired design.',
      date: '2024',
      tags: ['React', 'Tailwind', 'Vite', 'Design'],
      likes: 67,
      retweets: 19,
      replies: 8,
      image: '💼',
      status: 'completed'
    },
    {
      id: 4,
      type: 'learning',
      title: 'TypeScript Mastery',
      description: 'Diving deep into TypeScript! Learning advanced type patterns, generics, and how to build type-safe applications.',
      date: '2024',
      tags: ['TypeScript', 'Learning', 'WebDev'],
      likes: 34,
      retweets: 7,
      replies: 5,
      image: '📚',
      status: 'in-progress'
    },
    {
      id: 5,
      type: 'project',
      title: 'Task Management App',
      description: 'Developed a collaborative task management application with real-time updates using Socket.io and React.',
      date: '2023',
      tags: ['React', 'Socket.io', 'Real-time'],
      likes: 56,
      retweets: 14,
      replies: 9,
      image: '✅',
      status: 'completed'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('timeline');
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
      const timer = setInterval(() => {
        setVisibleItems(prev => {
          if (prev < timelineData.length) {
            return prev + 1;
          }
          return prev;
        });
      }, 300);

      return () => clearInterval(timer);
    }
  }, [isVisible, timelineData.length]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-green-400 bg-green-400/20';
      case 'in-progress':
        return 'text-yellow-400 bg-yellow-400/20';
      default:
        return 'text-gray-400 bg-gray-400/20';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'project':
        return '🚀';
      case 'achievement':
        return '🏆';
      case 'learning':
        return '📚';
      default:
        return '💭';
    }
  };

  return (
    <section id="timeline" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold thread-text mb-4">
            My Journey
          </h2>
          <p className="text-lg thread-text-secondary">
            A timeline of my projects, achievements, and learning milestones
          </p>
        </div>

        <div className="space-y-6">
          {timelineData.slice(0, visibleItems).map((item, index) => (
            <div
              key={item.id}
              className={`tweet-card animate-threadSlide`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Tweet Header */}
              <div className="flex items-start space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xl">
                  JV
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-bold thread-text">Justin Valladolid</h3>
                    <span className="thread-text-secondary">@justinvalladolid</span>
                    <span className="thread-text-secondary">·</span>
                    <span className="thread-text-secondary">{item.date}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                      {item.status}
                    </span>
                  </div>
                </div>
                <div className="text-2xl">
                  {getTypeIcon(item.type)}
                </div>
              </div>

              {/* Tweet Content */}
              <div className="ml-15">
                <h4 className="text-xl font-bold thread-text mb-2">
                  {item.title}
                </h4>
                <p className="thread-text-secondary mb-4 leading-relaxed">
                  {item.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm hover:bg-blue-500/30 transition-colors cursor-pointer"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Tweet Actions */}
                <div className="flex items-center space-x-6 text-thread-text-secondary">
                  <button className="flex items-center space-x-2 hover:text-blue-400 transition-colors">
                    <span>💬</span>
                    <span className="text-sm">{item.replies}</span>
                  </button>
                  <button className="flex items-center space-x-2 hover:text-green-400 transition-colors">
                    <span>🔄</span>
                    <span className="text-sm">{item.retweets}</span>
                  </button>
                  <button className="flex items-center space-x-2 hover:text-red-400 transition-colors">
                    <span>❤️</span>
                    <span className="text-sm">{item.likes}</span>
                  </button>
                  <button className="flex items-center space-x-2 hover:text-blue-400 transition-colors">
                    <span>📤</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        {visibleItems < timelineData.length && (
          <div className="text-center mt-8">
            <button className="btn-thread">
              Load More Tweets
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Timeline;
