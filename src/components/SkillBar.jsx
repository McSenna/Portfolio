import React, { useState, useEffect, useRef } from 'react';

const SkillBar = ({ skill, isVisible }) => {
  const [animatedPercentage, setAnimatedPercentage] = useState(0);
  const circleRef = useRef(null);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        setAnimatedPercentage(skill.percentage);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isVisible, skill.percentage]);

  const radius = 50;
  const strokeWidth = 6;
  const normalizedRadius = radius - strokeWidth * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDasharray = `${circumference} ${circumference}`;
  const strokeDashoffset = circumference - (animatedPercentage / 100) * circumference;

  return (
    <div className="skill-circle-3d group">
      {/* 3D Circular Progress */}
      <div className="relative w-28 h-28 mx-auto mb-4">
        <svg
          ref={circleRef}
          className="w-full h-full transform -rotate-90 transition-transform duration-500"
          width="100"
          height="100"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Background Circle */}
          <circle
            cx="50"
            cy="50"
            r={normalizedRadius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="transparent"
            className="text-slate-200 dark:text-slate-700"
          />
          {/* Progress Circle */}
          <circle
            cx="50"
            cy="50"
            r={normalizedRadius}
            stroke="url(#gradient)"
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
            style={{
              filter: 'drop-shadow(0 4px 8px rgba(37, 99, 235, 0.3))'
            }}
          />
          {/* Gradient Definition */}
          <defs>
            <linearGradient id={`gradient-${skill.name}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#0ea5e9" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Percentage Text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-semibold text-slate-700 dark:text-slate-300">
            {animatedPercentage}%
          </span>
        </div>

        {/* 3D Icon */}
        <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm icon-3d">
          {skill.icon}
        </div>
      </div>

      {/* Skill Name */}
      <div className="text-center">
        <h3 className="font-medium text-slate-600 dark:text-slate-400 text-sm">
          {skill.name}
        </h3>
      </div>
    </div>
  );
};

export default SkillBar;