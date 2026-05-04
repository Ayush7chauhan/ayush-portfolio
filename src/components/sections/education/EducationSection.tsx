import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../common/Container';
import { SectionTitle } from '../../common/SectionTitle';
import { educationData } from '../../../data/educationData';

export const EducationSection = () => {
  return (
    <section id="education" className="py-24 bg-surface relative">
      <Container>
        <SectionTitle 
          title="Education" 
          subtitle="Academic Background" 
          alignment="center" 
          className="items-center"
        />
        
        <div className="max-w-3xl mx-auto mt-12 relative">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-slate-200 hidden md:block"></div>
          
          <div className="space-y-12">
            {educationData.map((edu, index) => (
              <motion.div 
                key={edu.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-0 md:pl-24"
              >
                {/* Timeline dot */}
                <div className="hidden md:flex absolute left-8 top-2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary ring-4 ring-slate-50 z-10"></div>
                
                <div className="bg-card p-8 rounded-2xl border border-border-subtle shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                    <h3 className="text-xl font-bold text-text-main">{edu.degree}</h3>
                    <span className="inline-flex mt-2 sm:mt-0 px-3 py-1 bg-surface text-muted rounded-full text-sm font-medium self-start sm:self-auto">
                      {edu.startDate} - {edu.endDate}
                    </span>
                  </div>
                  <h4 className="text-lg font-medium text-primary mb-4">{edu.institution}, {edu.location}</h4>
                  <p className="text-muted leading-relaxed mb-6">{edu.description}</p>
                  
                  {edu.courses && edu.courses.length > 0 && (
                    <div>
                      <h5 className="text-sm font-semibold text-muted uppercase tracking-wider mb-3">Key Coursework</h5>
                      <div className="flex flex-wrap gap-2">
                        {edu.courses.map(course => (
                          <span key={course} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-md text-sm border border-blue-100">
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
