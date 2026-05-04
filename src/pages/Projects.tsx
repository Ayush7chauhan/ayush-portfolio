import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '../components/common/Container';
import { SectionTitle } from '../components/common/SectionTitle';
import { ProjectCard } from '../components/sections/projects/ProjectCard';
import { projectsData } from '../data/projectsData';

export const Projects = () => {
  const [filter, setFilter] = useState('All');
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = ['All', ...Array.from(new Set(projectsData.map(p => p.category)))];
  
  const filteredProjects = filter === 'All' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  return (
    <div className="py-24 bg-surface min-h-screen">
      <Container>
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <SectionTitle 
            title="My Projects" 
            subtitle="Portfolio" 
            alignment="center"
            className="mb-8"
          />
          <p className="text-muted text-lg">
            A comprehensive look at my previous work, spanning frontend applications, backend services, and full-stack side projects.
          </p>
        </div>
        
        {/* Filter Toolbar */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === category 
                  ? 'bg-slate-900 text-white shadow-md' 
                  : 'bg-card text-muted hover:bg-surface border border-border-subtle'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        
        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard project={project} index={0} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-xl font-medium text-text-main">No projects found for this category.</h3>
          </div>
        )}
      </Container>
    </div>
  );
};
