import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import { Container } from '../../common/Container';
import { SectionTitle } from '../../common/SectionTitle';
import { skillsData } from '../../../data/skillsData';

export const SkillsSection = () => {
  const [activeTab, setActiveTab] = useState('All');
  
  const allCategories = ['All', ...skillsData.map(c => c.title)];
  
  // Flatten skills with their parent category name for simple mapping
  const allSkills = skillsData.flatMap(c => 
    c.skills.map(skill => ({ ...skill, category: c.title }))
  );
  
  const filteredSkills = activeTab === 'All' 
    ? allSkills 
    : allSkills.filter(s => s.category === activeTab);

  const currentlyLearning = [
    "Advanced React Architecture",
    "Laravel API Integration",
    "Full Stack Deployment"
  ];

  return (
    <section id="skills" className="py-24 bg-surface relative overflow-hidden">
      <Container>
        <SectionTitle 
          title="My Toolkit" 
          subtitle="Skills & Technologies" 
          alignment="center" 
          className="items-center"
        />
        
        <div className="max-w-4xl mx-auto mt-12">
          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {allCategories.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-5 py-2.5 rounded-full text-sm font-semibold transition-colors duration-300 ${
                  activeTab === tab 
                    ? 'text-white' 
                    : 'text-muted hover:text-text-main bg-card border border-border-subtle'
                }`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="pill-tab"
                    className="absolute inset-0 bg-primary rounded-full z-0"
                    transition={{ type: "spring", duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            ))}
          </div>

          {/* Filtered Grid */}
          <div className="min-h-[300px]">
            <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              <AnimatePresence mode="popLayout">
                {filteredSkills.map((skill, index) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.2 }}
                    key={`${skill.name}-${skill.category}`}
                    className="bg-card border border-border-subtle rounded-xl p-4 flex flex-col items-center justify-center gap-3 shadow-sm hover:border-primary/50 hover:shadow-[0_0_20px_-5px_rgba(59,130,246,0.15)] transition-all group"
                  >
                    <span className="font-semibold text-text-main group-hover:text-primary transition-colors">{skill.name}</span>
                    <div className="w-full bg-surface rounded-full h-1.5 overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: 0.1 }}
                        className="bg-accent h-full rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Currently Learning Section */}
          <div className="mt-20 pt-10 border-t border-border-subtle">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-card p-6 rounded-2xl border border-border-subtle shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
              
              <div className="flex items-center gap-4 z-10">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent shrink-0">
                  <BookOpen size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text-main">Currently Learning</h3>
                  <p className="text-sm text-muted">Constantly upgrading my architecture knowledge.</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3 z-10 justify-center md:justify-end">
                {currentlyLearning.map(course => (
                  <div key={course} className="px-4 py-2 bg-surface text-sm font-medium text-text-main border border-border-subtle rounded-full flex items-center">
                    <span className="w-2 h-2 rounded-full bg-accent mr-2 animate-pulse"></span>
                    {course}
                  </div>
                ))}
              </div>
            </div>
          </div>
          
        </div>
      </Container>
    </section>
  );
};
