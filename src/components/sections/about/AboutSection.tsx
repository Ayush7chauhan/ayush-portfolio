import React from 'react';
import { motion } from 'framer-motion';
import { Code, Server, Lightbulb } from 'lucide-react';
import { Container } from '../../common/Container';
import { SectionTitle } from '../../common/SectionTitle';
import { profileData } from '../../../data/profileData';

export const AboutSection = () => {
  const cards = [
    {
      icon: <Code size={24} className="text-blue-500" />,
      title: 'Frontend',
      description: 'Building responsive, accessible and interactive user interfaces.',
      color: 'bg-blue-50 border-blue-100'
    },
    {
      icon: <Server size={24} className="text-emerald-500" />,
      title: 'Backend',
      description: 'Designing scalable APIs, database schemas and system architectures.',
      color: 'bg-emerald-50 border-emerald-100'
    },
    {
      icon: <Lightbulb size={24} className="text-amber-500" />,
      title: 'Problem Solving',
      description: 'Translating complex business requirements into elegant technical solutions.',
      color: 'bg-amber-50 border-amber-100'
    }
  ];

  return (
    <section id="about" className="py-24 bg-card relative">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <SectionTitle title="About Me" subtitle="Who I am" alignment="left" />
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-4 text-muted text-lg"
            >
              {profileData.bio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-8 grid grid-cols-2 gap-6 pt-8 border-t border-border-subtle"
            >
              <div>
                <span className="block text-sm font-semibold tracking-wider text-muted uppercase mb-1">Email</span>
                <a href={`mailto:${profileData.email}`} className="text-primary hover:underline font-medium">{profileData.email}</a>
              </div>
              <div>
                <span className="block text-sm font-semibold tracking-wider text-muted uppercase mb-1">Location</span>
                <span className="text-text-main font-medium">{profileData.location}</span>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {cards.map((card, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`${card.color} border p-8 rounded-2xl ${index === 2 ? 'sm:col-span-2 sm:w-1/2 sm:mx-auto' : ''}`}
                >
                  <div className="w-12 h-12 bg-card rounded-xl shadow-sm flex items-center justify-center mb-6">
                    {card.icon}
                  </div>
                  <h3 className="text-xl font-bold text-text-main mb-3">{card.title}</h3>
                  <p className="text-muted">{card.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
