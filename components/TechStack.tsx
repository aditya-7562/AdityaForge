import React from 'react';
import { SKILLS } from '../constants';

export const TechStack: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {SKILLS.map((skillGroup) => (
        <div key={skillGroup.category} className="space-y-3">
          <h3 className="font-semibold text-sm tracking-wide uppercase text-muted-foreground">
            {skillGroup.category}
          </h3>
          <div className="flex flex-wrap gap-2">
            {skillGroup.items.map((skill) => (
              <span 
                key={skill} 
                className="inline-flex items-center rounded-md border border-border bg-background px-2.5 py-1 text-sm font-medium transition-colors hover:border-primary/50 hover:bg-secondary/50 text-foreground"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};