const SkillBar = ({ skill }) => {
    return (
      <div>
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
    );
  };
  
  export default SkillBar;