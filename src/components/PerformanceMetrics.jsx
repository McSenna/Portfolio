import React, { useState, useEffect } from 'react';

const PerformanceMetrics = () => {
  const [metrics, setMetrics] = useState({
    loadTime: 0,
    renderTime: 0,
    memoryUsage: 0,
    bundleSize: 0
  });

  useEffect(() => {
    // Simulate performance metrics
    const updateMetrics = () => {
      setMetrics({
        loadTime: Math.random() * 200 + 100, // 100-300ms
        renderTime: Math.random() * 50 + 10, // 10-60ms
        memoryUsage: Math.random() * 20 + 5, // 5-25MB
        bundleSize: Math.random() * 500 + 200 // 200-700KB
      });
    };

    updateMetrics();
    const interval = setInterval(updateMetrics, 5000);

    return () => clearInterval(interval);
  }, []);

  const MetricCard = ({ icon, title, value, unit, color = 'blue' }) => {
    const colorClasses = {
      blue: 'text-blue-400 bg-blue-500/20',
      green: 'text-green-400 bg-green-500/20',
      purple: 'text-purple-400 bg-purple-500/20',
      orange: 'text-orange-400 bg-orange-500/20'
    };

    return (
      <div className="card-thread p-6 text-center">
        <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl ${colorClasses[color]}`}>
          {icon}
        </div>
        <div className="text-3xl font-bold thread-text mb-2">
          {value.toFixed(1)}
          <span className="text-lg thread-text-secondary ml-1">{unit}</span>
        </div>
        <div className="text-sm thread-text-secondary">
          {title}
        </div>
      </div>
    );
  };

  const LighthouseScore = ({ category, score, color }) => {
    const getScoreColor = (score) => {
      if (score >= 90) return 'text-green-400';
      if (score >= 50) return 'text-yellow-400';
      return 'text-red-400';
    };

    const getScoreBg = (score) => {
      if (score >= 90) return 'bg-green-500/20';
      if (score >= 50) return 'bg-yellow-500/20';
      return 'bg-red-500/20';
    };

    return (
      <div className="card-thread p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold thread-text">{category}</h3>
          <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold ${getScoreBg(score)} ${getScoreColor(score)}`}>
            {score}
          </div>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-1000 ${getScoreColor(score).replace('text-', 'bg-')}`}
            style={{ width: `${score}%` }}
          />
        </div>
      </div>
    );
  };

  const lighthouseScores = [
    { category: 'Performance', score: 95, icon: '⚡' },
    { category: 'Accessibility', score: 98, icon: '♿' },
    { category: 'Best Practices', score: 92, icon: '✅' },
    { category: 'SEO', score: 89, icon: '🔍' }
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold thread-text mb-4">
            Performance Metrics
          </h2>
          <p className="text-lg thread-text-secondary">
            Real-time performance data and optimization insights
          </p>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <MetricCard
            icon="⚡"
            title="Load Time"
            value={metrics.loadTime}
            unit="ms"
            color="green"
          />
          <MetricCard
            icon="🎨"
            title="Render Time"
            value={metrics.renderTime}
            unit="ms"
            color="blue"
          />
          <MetricCard
            icon="💾"
            title="Memory Usage"
            value={metrics.memoryUsage}
            unit="MB"
            color="purple"
          />
          <MetricCard
            icon="📦"
            title="Bundle Size"
            value={metrics.bundleSize}
            unit="KB"
            color="orange"
          />
        </div>

        {/* Lighthouse Scores */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {lighthouseScores.map((score, index) => (
            <LighthouseScore
              key={index}
              category={score.category}
              score={score.score}
              icon={score.icon}
            />
          ))}
        </div>

        {/* Performance Tips */}
        <div className="card-thread p-8">
          <h3 className="text-2xl font-bold thread-text mb-6">Performance Tips</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold thread-text mb-1">Code Splitting</h4>
                  <p className="text-sm thread-text-secondary">
                    Implemented dynamic imports for optimal bundle loading
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold thread-text mb-1">Image Optimization</h4>
                  <p className="text-sm thread-text-secondary">
                    Using WebP format and lazy loading for images
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold thread-text mb-1">Caching Strategy</h4>
                  <p className="text-sm thread-text-secondary">
                    Implemented service worker for offline functionality
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold thread-text mb-1">Minification</h4>
                  <p className="text-sm thread-text-secondary">
                    CSS and JavaScript are minified and compressed
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold thread-text mb-1">CDN Usage</h4>
                  <p className="text-sm thread-text-secondary">
                    Static assets served from global CDN
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold thread-text mb-1">Tree Shaking</h4>
                  <p className="text-sm thread-text-secondary">
                    Unused code eliminated from final bundle
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PerformanceMetrics;
