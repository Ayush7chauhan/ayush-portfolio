import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ExternalLink, ArrowRight, Star } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';
import { Project } from '../../../types/project';
import { Badge } from '../../common/Badge';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-card rounded-2xl border border-border-subtle overflow-hidden hover:shadow-xl hover:shadow-primary/5 hover:border-primary/30 transition-all duration-300 flex flex-col h-full relative"
    >
      {/* Featured Badge */}
      {project.featured && (
        <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 bg-white/90 dark:bg-slate-900/90 backdrop-blur border border-slate-200 dark:border-slate-700 text-yellow-500 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
          <Star size={12} fill="currentColor" />
          FEATURED
        </div>
      )}

      {/* Status Badge */}
      {project.status && (
        <div className={`absolute top-4 left-4 z-20 flex items-center bg-white/90 dark:bg-slate-900/90 backdrop-blur border border-slate-200 dark:border-slate-700 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg ${project.status === 'Ongoing' ? 'text-accent' : 'text-primary'}`}>
          <span className={`w-1.5 h-1.5 rounded-full mr-2 ${project.status === 'Ongoing' ? 'bg-accent animate-pulse' : 'bg-primary'}`}></span>
          {project.status.toUpperCase()}
        </div>
      )}

      <div className="relative h-56 overflow-hidden bg-slate-50 dark:bg-slate-800/50 flex-shrink-0">
        {imgError || !project.thumbnailUrl ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900/50 border-b border-border-subtle">
            <div className="w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-center mb-3">
              <span className="text-3xl font-bold text-slate-400 dark:text-slate-500">{project.title.charAt(0)}</span>
            </div>
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Image Unavailable</span>
          </div>
        ) : (
          <img 
            src={project.thumbnailUrl} 
            alt={project.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            onError={() => setImgError(true)}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60"></div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-text-main mb-2 tracking-tight group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-muted text-sm mb-4 line-clamp-3">
          {project.shortDescription}
        </p>

        {/* Project Tags */}
        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-5 mt-auto pt-2">
            {project.tags.map(tag => (
              <span key={tag} className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 px-2.5 py-1 rounded-md shadow-sm">
                {tag}
              </span>
            ))}
          </div>
        )}
        
        <div className="flex flex-wrap gap-2 mb-6 mt-auto">
          {project.techStack.slice(0, 3).map((tech) => (
            <Badge key={tech.name} variant="slate" className="text-[11px] px-2.5 py-1">
              {tech.name}
            </Badge>
          ))}
          {project.techStack.length > 3 && (
            <Badge variant="slate" className="text-[11px] px-2.5 py-1">+{project.techStack.length - 3}</Badge>
          )}
        </div>
        
        <div className="flex items-center justify-between border-t border-border-subtle pt-4 mt-auto">
          <Link 
            to={`/projects/${project.id}`} 
            className="inline-flex items-center text-sm font-semibold text-primary hover:text-blue-500 transition-colors"
          >
            View Details <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
          
          <div className="flex gap-3 text-slate-400">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="hover:text-text-main transition-colors">
                <FiGithub size={18} />
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                <ExternalLink size={18} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
