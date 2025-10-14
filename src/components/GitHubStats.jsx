import React, { useState, useEffect } from 'react';

const GitHubStats = () => {
  const [stats, setStats] = useState({
    followers: 0,
    following: 0,
    publicRepos: 0,
    totalStars: 0,
    totalCommits: 0,
    contributions: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading GitHub stats
    const loadStats = async () => {
      setIsLoading(true);
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock data - replace with actual GitHub API calls
      setStats({
        followers: 127,
        following: 89,
        publicRepos: 24,
        totalStars: 156,
        totalCommits: 1247,
        contributions: 892
      });
      
      setIsLoading(false);
    };

    loadStats();
  }, []);

  const StatCard = ({ icon, label, value, color = 'blue' }) => {
    const colorClasses = {
      blue: 'text-blue-400 bg-blue-500/20',
      green: 'text-green-400 bg-green-500/20',
      purple: 'text-purple-400 bg-purple-500/20',
      orange: 'text-orange-400 bg-orange-500/20',
      red: 'text-red-400 bg-red-500/20'
    };

    return (
      <div className="card-thread p-6 text-center hover:scale-105 transition-transform duration-300">
        <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl ${colorClasses[color]}`}>
          {icon}
        </div>
        <div className="text-3xl font-bold thread-text mb-2">
          {isLoading ? (
            <div className="animate-pulse bg-gray-600 h-8 w-16 mx-auto rounded"></div>
          ) : (
            value.toLocaleString()
          )}
        </div>
        <div className="text-sm thread-text-secondary">
          {label}
        </div>
      </div>
    );
  };

  const ContributionGrid = () => {
    const weeks = 52;
    const daysPerWeek = 7;
    const contributions = Array.from({ length: weeks * daysPerWeek }, (_, i) => {
      const level = Math.floor(Math.random() * 5); // 0-4 contribution levels
      return { level, date: new Date(Date.now() - (weeks * daysPerWeek - i) * 24 * 60 * 60 * 1000) };
    });

    const getColor = (level) => {
      const colors = [
        'bg-gray-800', // No contributions
        'bg-green-900', // 1-3 contributions
        'bg-green-700', // 4-6 contributions
        'bg-green-500', // 7-9 contributions
        'bg-green-400'  // 10+ contributions
      ];
      return colors[level] || colors[0];
    };

    return (
      <div className="card-thread p-6">
        <h3 className="text-xl font-bold thread-text mb-4">Contribution Activity</h3>
        <div className="grid grid-cols-52 gap-1">
          {contributions.map((contribution, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-sm ${getColor(contribution.level)} hover:scale-125 transition-transform cursor-pointer`}
              title={`${contribution.level} contributions on ${contribution.date.toLocaleDateString()}`}
            />
          ))}
        </div>
        <div className="flex items-center justify-between mt-4 text-sm thread-text-secondary">
          <span>Less</span>
          <div className="flex space-x-1">
            {[0, 1, 2, 3, 4].map(level => (
              <div key={level} className={`w-3 h-3 rounded-sm ${getColor(level)}`} />
            ))}
          </div>
          <span>More</span>
        </div>
      </div>
    );
  };

  const TopLanguages = () => {
    const languages = [
      { name: 'JavaScript', percentage: 45, color: '#F7DF1E' },
      { name: 'TypeScript', percentage: 25, color: '#3178C6' },
      { name: 'Python', percentage: 15, color: '#3776AB' },
      { name: 'CSS', percentage: 10, color: '#1572B6' },
      { name: 'HTML', percentage: 5, color: '#E34F26' }
    ];

    return (
      <div className="card-thread p-6">
        <h3 className="text-xl font-bold thread-text mb-4">Top Languages</h3>
        <div className="space-y-3">
          {languages.map((lang, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: lang.color }}
              />
              <div className="flex-1">
                <div className="flex justify-between text-sm mb-1">
                  <span className="thread-text">{lang.name}</span>
                  <span className="thread-text-secondary">{lang.percentage}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all duration-1000"
                    style={{
                      width: `${lang.percentage}%`,
                      backgroundColor: lang.color
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold thread-text mb-4">
            GitHub Activity
          </h2>
          <p className="text-lg thread-text-secondary">
            My coding journey and contributions to the open source community
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">
          <StatCard icon="👥" label="Followers" value={stats.followers} color="blue" />
          <StatCard icon="👤" label="Following" value={stats.following} color="green" />
          <StatCard icon="📁" label="Repositories" value={stats.publicRepos} color="purple" />
          <StatCard icon="⭐" label="Stars" value={stats.totalStars} color="orange" />
          <StatCard icon="💾" label="Commits" value={stats.totalCommits} color="red" />
          <StatCard icon="📊" label="Contributions" value={stats.contributions} color="blue" />
        </div>

        {/* Detailed Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ContributionGrid />
          <TopLanguages />
        </div>

        {/* GitHub Profile Link */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/justinvalladolid"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center space-x-2"
          >
            <span>🐙</span>
            <span>View GitHub Profile</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default GitHubStats;
