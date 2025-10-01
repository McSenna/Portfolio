import React from 'react';
import SkillBar from './SkillBar';

const Skills = () => {
  const frontendSkills = [
    { name: 'React.js', percentage: 90 },
    { name: 'JavaScript', percentage: 85 },
    { name: 'HTML5 & CSS3', percentage: 95 },
    { name: 'Tailwind CSS', percentage: 70 }
  ];
  
  const otherSkills = [
    { name: 'Git & GitHub', percentage: 90 },
    { name: 'Responsive Design', percentage: 90 },
    { name: 'UI/UX Principles', percentage: 80 },
    { name: 'Jest & Testing', percentage: 60 }
  ];

  return (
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
              {frontendSkills.map((skill) => (
                <SkillBar key={skill.name} skill={skill} />
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-semibold text-center mb-8">Tools & Others</h3>
            <div className="space-y-6">
              {otherSkills.map((skill) => (
                <SkillBar key={skill.name} skill={skill} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
