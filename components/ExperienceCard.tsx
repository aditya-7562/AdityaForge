import React from 'react';
import { Experience } from '../types';

interface ExperienceCardProps {
  experience: Experience;
}

export const ExperienceCard: React.FC<ExperienceCardProps> = ({ experience }) => {
  return (
    <div className="relative pl-8 border-l border-slate-200 dark:border-slate-800 pb-12 last:pb-0 group">
      {/* Timeline dot */}
      <div className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600 ring-4 ring-slate-50 dark:ring-slate-900 transition-colors duration-300 group-hover:bg-blue-600 dark:group-hover:bg-blue-500 group-hover:ring-blue-50 dark:group-hover:ring-blue-900/30" />
      
      {/* Card Content Wrapper */}
      <div className="p-4 -m-4 rounded-lg transition-colors duration-200 group-hover:bg-white dark:group-hover:bg-slate-900 group-hover:shadow-sm border border-transparent group-hover:border-slate-100 dark:group-hover:border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 tracking-tight group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
            {experience.role}
          </h3>
          <span className="text-xs font-mono font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded inline-block w-fit mt-1 sm:mt-0 border border-slate-200 dark:border-slate-700">
            {experience.period}
          </span>
        </div>
        
        <div className="text-base font-medium text-slate-700 dark:text-slate-300 mb-4">
          {experience.company}
        </div>
        
        <ul className="list-disc list-outside ml-4 space-y-2 text-slate-500 dark:text-slate-400 text-sm mb-5 leading-relaxed">
          {experience.description.map((point, index) => (
            <li key={index}>{point}</li>
          ))}
        </ul>
        
        <div className="flex flex-wrap gap-2">
          {experience.skills.map(skill => (
            <span key={skill} className="text-xs font-medium text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 px-2 py-0.5 rounded bg-slate-50 dark:bg-slate-800/50">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};