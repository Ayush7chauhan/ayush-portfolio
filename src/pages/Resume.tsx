import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Maximize2 } from 'lucide-react';
import { Container } from '../components/common/Container';
import { SectionTitle } from '../components/common/SectionTitle';
import { Button } from '../components/common/Button';
import { SEO } from '../components/common/SEO';
import { Skeleton } from '../components/common/Skeleton';
import { experienceData } from '../data/educationData';
import { profileData } from '../data/profileData';

export const Resume = () => {
  const [pdfLoaded, setPdfLoaded] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    // Simulate slight natural load time if file is instant to ensure skeleton is visible briefly
    const timer = setTimeout(() => setPdfLoaded(true), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <SEO 
        title="Resume" 
        description="View my detailed developer resume, work experience, and educational background." 
      />
      <div className="py-24 bg-bg-dark min-h-screen">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <SectionTitle 
              title="Professional Experience" 
              subtitle="Resume" 
              className="mb-6 md:mb-0"
            />
            <Button asLink href={profileData.resumeUrl || '#'} leftIcon={<Download size={18} />}>
              Download Full Resume
            </Button>
          </div>

          {/* Interactive Resume Preview */}
          {profileData.resumeUrl && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-5xl mx-auto mb-24"
            >
              <div className="bg-card p-2 rounded-3xl border border-border-subtle shadow-2xl overflow-hidden relative">
                <div className="absolute top-4 right-6 flex gap-2 z-10 hidden md:flex bg-surface/80 backdrop-blur rounded-lg p-1 border border-border-subtle">
                  <a href={profileData.resumeUrl} target="_blank" rel="noreferrer" className="p-2 text-muted hover:text-primary transition-colors cursor-pointer" title="Open Full Screen">
                    <Maximize2 size={18} />
                  </a>
                </div>
                
                <div className="relative w-full aspect-[1/1.4] md:aspect-[16/9] lg:aspect-[1/1.2] max-h-[800px] overflow-hidden rounded-2xl bg-[#323639]">
                  {!pdfLoaded && (
                    <div className="absolute inset-0 z-10 flex flex-col gap-4 p-8">
                      <Skeleton className="w-1/2 h-8" />
                      <Skeleton className="w-1/4 h-4 mb-4" />
                      <Skeleton className="w-full h-[1px] bg-surface border border-border-subtle/50" />
                      <div className="flex gap-4">
                        <Skeleton className="w-1/4 h-[800px]" />
                        <Skeleton className="w-3/4 h-[800px]" />
                      </div>
                    </div>
                  )}
                  {/* We use an object tag with iframe fallback for perfect universal PDF rendering */}
                  <object 
                    data={profileData.resumeUrl} 
                    type="application/pdf" 
                    className={`w-full h-full border-none transition-opacity duration-1000 ${pdfLoaded ? 'opacity-100' : 'opacity-0'}`}
                  >
                    <iframe 
                      src={profileData.resumeUrl}
                      className="w-full h-full border-none"
                      title="Resume Preview"
                    />
                  </object>
                </div>
              </div>
            </motion.div>
          )}
          
          {/* Work Experience Mapping (if applicable in future) */}
          {experienceData.length > 0 && (
            <div className="max-w-4xl mx-auto relative mb-24">
              <div className="absolute left-8 top-0 bottom-0 w-px bg-surface hidden md:block"></div>
              
              <div className="space-y-12">
                {experienceData.map((exp, index) => (
                  <motion.div 
                    key={exp.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="relative pl-0 md:pl-24"
                  >
                    <div className="hidden md:flex absolute left-8 top-2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary ring-4 ring-bg-dark z-10"></div>
                    
                    <div className="bg-surface p-8 rounded-2xl border border-border-subtle transition-all hover:bg-card hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.1)] hover:-translate-y-1 group">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                        <h3 className="text-2xl font-bold text-text-main group-hover:text-primary transition-colors">{exp.role}</h3>
                        <span className="inline-flex mt-2 sm:mt-0 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold self-start sm:self-auto">
                          {exp.startDate} - {exp.endDate}
                        </span>
                      </div>
                      <h4 className="text-xl font-medium text-muted mb-6">{exp.company} <span className="text-slate-600 font-normal">| {exp.location}</span></h4>
                      
                      <ul className="space-y-3 text-muted">
                        {exp.description.map((item, i) => (
                          <li key={i} className="flex relative pl-5">
                            <span className="absolute left-0 top-2.5 w-1.5 h-1.5 bg-primary/50 rounded-full"></span>
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </Container>
      </div>
    </>
  );
};
