import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../../common/Container';
import { SectionTitle } from '../../common/SectionTitle';
import { Button } from '../../common/Button';
import { ProjectCard } from './ProjectCard';
import { projectsData } from '../../../data/projectsData';

export const ProjectsSection = () => {
  // Only show featured projects on home page
  const featuredProjects = projectsData.filter(p => p.featured).slice(0, 4);

  return (
    <section id="projects" className="py-24 bg-card relative">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <SectionTitle 
            title="Featured Work / Projects" 
            subtitle="Portfolio" 
            className="mb-0"
          />
          <Link to="/projects" className="hidden md:inline-flex items-center text-primary font-medium hover:text-blue-700 transition-colors group pb-4">
            View All Projects 
            <ArrowRight size={18} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <Button asLink to="/projects" variant="outline" rightIcon={<ArrowRight size={18} />}>
            View All Projects
          </Button>
        </div>
      </Container>
    </section>
  );
};
