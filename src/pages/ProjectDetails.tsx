import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Calendar, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';
import { Container } from '../components/common/Container';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { SEO } from '../components/common/SEO';
import { Skeleton } from '../components/common/Skeleton';
import { projectsData } from '../data/projectsData';
import { Project } from '../types/project';

export const ProjectDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const found = projectsData.find(p => p.id === id);
    if (found) {
      setProject(found);
    }
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-surface">
        <h2 className="text-3xl font-bold text-text-main mb-4">Project Not Found</h2>
        <Button onClick={() => navigate('/projects')} leftIcon={<ArrowLeft size={18} />}>
          Back to Projects
        </Button>
      </div>
    );
  }

  const images = project.galleryUrls && project.galleryUrls.length > 0 
    ? project.galleryUrls 
    : [project.thumbnailUrl];

  return (
    <>
      <SEO 
        title={project.title} 
        description={project.shortDescription} 
        image={images[0]} 
      />
      <div className="py-24 bg-surface min-h-screen">
        <Container>
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto mb-16"
          >
            <Link to="/projects" className="inline-flex items-center text-muted hover:text-primary transition-colors mb-8 font-medium">
              <ArrowLeft size={18} className="mr-2" /> Back to all projects
            </Link>
            
            <div className="flex flex-wrap gap-3 mb-6">
              <Badge variant="slate">{project.category}</Badge>
              {project.status && (
                <Badge variant={project.status === 'Completed' ? 'secondary' : 'primary'}>{project.status}</Badge>
              )}
              <span className="inline-flex items-center text-sm text-muted font-medium">
                <Calendar size={14} className="mr-1.5" /> {project.year}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-extrabold text-text-main mb-6 leading-tight">
              {project.title}
            </h1>
            
            <p className="text-xl text-muted leading-relaxed mb-8">
              {project.shortDescription}
            </p>
            
            <div className="flex flex-wrap gap-4">
              {project.liveUrl && (
                <Button asLink href={project.liveUrl} leftIcon={<ExternalLink size={18} />}>
                  Visit Live Site
                </Button>
              )}
              {project.githubUrl && (
                <Button asLink href={project.githubUrl} variant="outline" leftIcon={<FiGithub size={18} />}>
                  View Source Code
                </Button>
              )}
            </div>
          </motion.div>
          
          {/* Gallery Hero Component */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-20"
          >
            <div className="relative rounded-3xl overflow-hidden border border-border-subtle shadow-xl bg-card aspect-video max-h-[600px] mb-4 flex items-center justify-center">
              {!imageLoaded && <Skeleton className="absolute inset-0 w-full h-full" />}
              <img 
                src={images[activeImage]} 
                alt={`${project.title} presentation`} 
                className={`w-full h-full object-cover transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                onLoad={() => setImageLoaded(true)}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${project.title.charAt(0)}&background=111827&color=64748b&size=1024`;
                }}
              />
              {images.length > 1 && (
                <>
                  <button 
                    onClick={() => {
                      setImageLoaded(false);
                      setActiveImage(prev => prev === 0 ? images.length - 1 : prev - 1)
                    }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-surface/50 hover:bg-surface text-text-main backdrop-blur-md transition-colors"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button 
                    onClick={() => {
                      setImageLoaded(false);
                      setActiveImage(prev => prev === images.length - 1 ? 0 : prev + 1)
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-surface/50 hover:bg-surface text-text-main backdrop-blur-md transition-colors"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}
            </div>
            
            {/* Thumbnail Strip */}
            {images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
                {images.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => {
                      if(activeImage !== idx) {
                        setImageLoaded(false);
                        setActiveImage(idx);
                      }
                    }}
                    className={`relative flex-shrink-0 w-32 h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 ${activeImage === idx ? 'border-primary' : 'border-border-subtle opacity-50 hover:opacity-100'}`}
                  >
                    <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
          
          {/* Content Details */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 max-w-6xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-12"
            >
              <section>
                <h3 className="text-2xl font-bold text-text-main mb-6">Overview</h3>
                <p className="text-lg text-muted leading-relax whitespace-pre-line">
                  {project.fullDescription}
                </p>
              </section>
              
              {project.features && project.features.length > 0 && (
                <section>
                  <h3 className="text-2xl font-bold text-text-main mb-6">Key Features</h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {project.features.map((feature, i) => (
                      <li key={i} className="bg-surface rounded-2xl p-6 border border-border-subtle">
                        <h4 className="flex items-center text-lg font-bold text-text-main mb-2">
                          <CheckCircle2 size={20} className="text-accent mr-2 flex-shrink-0" />
                          {feature.title}
                        </h4>
                        <p className="text-muted ml-7">{feature.description}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <div className="sticky top-32 bg-surface rounded-3xl p-8 border border-border-subtle">
                <h3 className="text-xl font-bold text-text-main mb-6">Technologies Used</h3>
                <div className="flex flex-col gap-3">
                  {project.techStack.map((tech) => (
                    <div key={tech.name} className="flex items-center gap-3 bg-card p-3 rounded-xl shadow-sm border border-border-subtle">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                        {tech.name.substring(0, 2).toUpperCase()}
                      </div>
                      <span className="font-semibold text-text-main">{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </div>
    </>
  );
};
