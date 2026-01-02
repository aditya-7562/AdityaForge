import React from 'react';
import { Project } from '../types';
import { X, ExternalLink, Github, Server, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './Button';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose }) => {
  // Lock body scroll when modal is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  // Handle ESC key to close modal
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-background/80 dark:bg-black/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 pointer-events-none"
          >
            <div className="w-full max-w-3xl max-h-[85vh] overflow-y-auto bg-white dark:bg-slate-950 rounded-lg shadow-lg border border-border flex flex-col pointer-events-auto relative">
              
              {/* Header Image */}
              <div className="w-full h-48 sm:h-64 bg-gray-100 dark:bg-slate-900 shrink-0 relative">
                 <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover"
                 />
                 <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 bg-white/90 dark:bg-black/50 rounded-full hover:bg-white dark:hover:bg-black text-slate-900 dark:text-white transition-colors shadow-sm"
                    aria-label="Close modal"
                 >
                    <X size={20} />
                 </button>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8 space-y-8">
                
                {/* Header */}
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">{project.title}</h2>
                    <div className="flex gap-3">
                      {project.repoLink && (
                        <a href={project.repoLink} target="_blank" rel="noopener noreferrer">
                          <Button variant="outline" size="sm" className="gap-2 dark:bg-slate-900 dark:border-slate-800">
                            <Github size={16} /> Code
                          </Button>
                        </a>
                      )}
                      {project.liveLink && (
                        <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                          <Button size="sm" className="gap-2">
                            <ExternalLink size={16} /> Live Demo
                          </Button>
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-lg text-muted-foreground">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                        <span key={tag} className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground font-mono">
                            {tag}
                        </span>
                    ))}
                  </div>
                </div>

                <hr className="border-border" />

                {/* Case Study Grid */}
                <div className="grid gap-8 md:grid-cols-2">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 font-semibold text-red-600 dark:text-red-400">
                        <AlertCircle size={18} />
                        <h3>The Problem</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{project.problem}</p>
                  </div>

                   <div className="space-y-3">
                    <div className="flex items-center gap-2 font-semibold text-blue-600 dark:text-blue-400">
                        <CheckCircle2 size={18} />
                        <h3>The Solution</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{project.solution}</p>
                  </div>
                </div>

                 <div className="space-y-3">
                    <div className="flex items-center gap-2 font-semibold text-purple-600 dark:text-purple-400">
                        <Server size={18} />
                        <h3>Architecture & Technical Decisions</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-line border-l-4 border-purple-100 dark:border-purple-900 pl-4">
                        {project.architecture}
                    </p>
                  </div>

                  <div className="bg-secondary/30 p-4 rounded-lg border border-secondary">
                    <h3 className="font-semibold mb-2 text-sm uppercase tracking-wider text-foreground">Outcome</h3>
                    <p className="text-sm text-muted-foreground font-medium">{project.outcome}</p>
                  </div>

              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};