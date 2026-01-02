import React, { useState } from 'react';
import { Header } from './components/Header';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import { ExperienceCard } from './components/ExperienceCard';
import { TechStack } from './components/TechStack';
import { Button } from './components/Button';
import { AnimatedSection } from './components/AnimatedSection';
import { HERO_DATA, PROJECTS, CERTIFICATIONS, EXPERIENCE, SOCIAL_LINKS } from './constants';
import { Project } from './types';
import { fadeInUp, staggerContainer } from './lib/animations';
import { Github, Linkedin, Mail, FileText, ArrowRight, Terminal, Briefcase, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300); // Wait for animation
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-foreground flex flex-col relative overflow-x-hidden selection:bg-blue-100 selection:text-blue-900 dark:selection:bg-blue-900 dark:selection:text-white transition-colors duration-300">
      
      {/* Engineered Background System */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Base Dot Matrix - adjusted for dark mode */}
        <div className="absolute inset-0 bg-[radial-gradient(#64748b_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.06] dark:opacity-[0.03]"></div>
        
        {/* Vignette Mask - darkened for dark mode */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,transparent_0%,#f8fafc_100%)] dark:bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,transparent_0%,#020617_100%)]"></div>
        
        {/* Top Center Ambient Glow (Hero Highlight) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-100/40 dark:bg-blue-900/10 blur-[100px] rounded-full opacity-60"></div>
      </div>

      <Header />

      <main className="flex-1 relative z-10">
        
        {/* HERO SECTION */}
        <motion.section 
          id="hero"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="relative pt-32 pb-20 md:pt-48 md:pb-32 container mx-auto px-4 md:px-6"
        >
          <div className="max-w-3xl space-y-8">
            <div className="space-y-4">
               <motion.div 
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ delay: 0.2 }}
                 className="inline-flex items-center rounded-full border border-blue-100 dark:border-blue-900 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md px-3 py-1 text-sm text-blue-700 dark:text-blue-400 shadow-sm"
               >
                  <span className="flex h-2 w-2 rounded-full bg-blue-500 mr-2 animate-pulse"></span>
                  Distributed Systems & Full-Stack Architecture
                </motion.div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                {HERO_DATA.name}
                <span className="block text-2xl md:text-3xl text-slate-500 dark:text-slate-400 font-medium mt-2">
                  {HERO_DATA.role}
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                {HERO_DATA.tagline}
              </p>
              <p className="text-base text-slate-500 dark:text-slate-400 max-w-xl">
                {HERO_DATA.aboutShort}
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <a href="#projects">
                <Button size="lg" className="rounded-full px-8 shadow-xl shadow-blue-900/10 dark:shadow-black/30 hover:shadow-blue-900/20 dark:hover:shadow-black/50 transition-all duration-300">View Projects</Button>
              </a>
              <a href="/resume.pdf">
                <Button variant="outline" size="lg" className="rounded-full px-8 gap-2 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm hover:bg-white dark:hover:bg-slate-800 border-slate-200 dark:border-slate-700">
                   <FileText size={18} /> Download Resume
                </Button>
              </a>
            </div>

            <div className="flex items-center gap-6 pt-8 text-slate-400 dark:text-slate-500">
               {SOCIAL_LINKS.map(link => (
                 <a 
                   key={link.platform}
                   href={link.url} 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors hover:scale-110 transform duration-200"
                   aria-label={link.platform}
                 >
                    {link.icon === 'github' && <Github size={24} />}
                    {link.icon === 'linkedin' && <Linkedin size={24} />}
                    {link.icon === 'mail' && <Mail size={24} />}
                 </a>
               ))}
            </div>
          </div>
        </motion.section>

        {/* SKILLS SECTION */}
        <AnimatedSection
          id="skills"
          className="py-12 border-y border-slate-200/60 dark:border-slate-800/60 bg-white/40 dark:bg-slate-900/40 backdrop-blur-sm"
        >
          <div className="container mx-auto px-4 md:px-6">
             <div className="flex items-center gap-3 mb-8">
                <Cpu className="text-slate-400" size={24} />
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">Technical Arsenal</h2>
             </div>
             <TechStack />
          </div>
        </AnimatedSection>

        {/* PROJECTS SECTION */}
        <AnimatedSection
          id="projects" 
          className="py-20"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div className="space-y-1">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">Featured Engineering</h2>
                <p className="text-slate-500 dark:text-slate-400">
                  Selected production-grade projects. Click to see architecture details.
                </p>
              </div>
              <a href="https://github.com/aditya-forge" target="_blank" rel="noopener noreferrer" className="hidden md:block">
                  <Button variant="ghost" className="gap-2 group text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200">
                      View all on GitHub <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Button>
              </a>
            </div>

            <motion.div 
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {PROJECTS.map((project) => (
                <motion.div key={project.id} variants={fadeInUp}>
                  <ProjectCard 
                    project={project} 
                    onClick={() => handleProjectClick(project)} 
                  />
                </motion.div>
              ))}
            </motion.div>
            
             <div className="mt-8 text-center md:hidden">
                  <a href="https://github.com/aditya-forge" target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" className="w-full">
                          View all on GitHub
                      </Button>
                  </a>
             </div>
          </div>
        </AnimatedSection>

        {/* EXPERIENCE SECTION */}
        <AnimatedSection
          id="experience" 
          className="py-20 relative"
        >
           {/* Subtle background for experience to differentiate */}
           <div className="absolute inset-0 bg-slate-100/50 dark:bg-slate-900/30 -skew-y-1 transform origin-bottom-right z-0"></div>
           
          <div className="container mx-auto px-4 md:px-6 max-w-3xl relative z-10">
             <div className="flex items-center gap-3 mb-10">
                <Briefcase className="text-slate-400" size={28} />
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">Professional Experience</h2>
             </div>
             
             <div className="space-y-4">
                {EXPERIENCE.map((exp) => (
                  <ExperienceCard key={exp.id} experience={exp} />
                ))}
             </div>
          </div>
        </AnimatedSection>

        {/* CERTIFICATIONS SECTION */}
        <AnimatedSection
          id="certifications" 
          className="py-20"
        >
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight mb-8 text-slate-900 dark:text-slate-50">Certifications & Competencies</h2>
            <div className="grid gap-4">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.id} className="group flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-slate-300 dark:hover:border-slate-700 transition-all shadow-sm hover:shadow-md dark:hover:shadow-none">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                        <h3 className="font-semibold text-lg text-slate-900 dark:text-slate-100">{cert.name}</h3>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium border border-slate-200 dark:border-slate-700">
                            {cert.category}
                        </span>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{cert.issuer} • {cert.date}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{cert.description}</p>
                  </div>
                   <div className="mt-4 sm:mt-0 opacity-0 group-hover:opacity-100 transition-opacity">
                     <a href={cert.link} className="inline-flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
                        Verify <ExternalLinkIcon className="ml-1 h-3 w-3" />
                     </a>
                   </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* ABOUT / CTA SECTION */}
        <section id="about" className="py-24 bg-slate-900 dark:bg-black text-slate-50 relative overflow-hidden">
           {/* Decorative circles in background */}
           <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
              <div className="absolute -top-24 -left-24 w-[500px] h-[500px] rounded-full bg-blue-500 blur-[120px]"></div>
              <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-indigo-500 blur-[100px]"></div>
           </div>

           <motion.div 
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true }}
             variants={fadeInUp}
             className="container mx-auto px-4 md:px-6 text-center max-w-3xl space-y-8 relative z-10"
           >
              <div className="mx-auto w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-sm border border-white/20 mb-6">
                <Terminal size={32} className="text-blue-400" />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Ready to build scalable systems?</h2>
              <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
                I am currently looking for roles where I can contribute to backend architecture, distributed systems, and engineering culture.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                 <a href="mailto:hello@adityaforge.com">
                    <Button variant="secondary" size="lg" className="w-full sm:w-auto h-12 px-8 text-base shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-all bg-white text-slate-900 hover:bg-blue-50">
                        Contact Me
                    </Button>
                 </a>
                 <a href="/resume.pdf">
                    <Button variant="outline" size="lg" className="w-full sm:w-auto h-12 px-8 text-base bg-transparent text-white border-slate-700 hover:bg-white/10 hover:text-white hover:border-white/50">
                        Get Resume
                    </Button>
                 </a>
              </div>
           </motion.div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="py-8 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 relative z-10">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} Aditya.</p>
          <div className="flex gap-6">
             {SOCIAL_LINKS.filter(link => link.icon !== 'file').map(link => (
               <a 
                 key={link.platform}
                 href={link.url}
                 target={link.url.startsWith('mailto:') ? undefined : '_blank'}
                 rel={link.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                 className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
               >
                 {link.platform}
               </a>
             ))}
          </div>
        </div>
      </footer>

      {/* MODAL */}
      <ProjectModal 
        project={selectedProject} 
        isOpen={isModalOpen} 
        onClose={closeModal} 
      />
    </div>
  );
}

// Helper for Certification
function ExternalLinkIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

export default App;