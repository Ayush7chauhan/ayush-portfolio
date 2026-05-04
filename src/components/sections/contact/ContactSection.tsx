import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone } from 'lucide-react';
import { Container } from '../../common/Container';
import { SectionTitle } from '../../common/SectionTitle';
import { profileData } from '../../../data/profileData';
import { ContactForm } from './ContactForm';

export const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-card relative">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4 flex flex-col pt-8">
            <SectionTitle title="Get in Touch" subtitle="Contact" className="mb-8" />
            
            <p className="text-muted mb-10 text-lg">
              Have a project in mind, looking for a developer, or just want to chat? Fill out the form or reach out through social media.
            </p>
            
            <div className="space-y-8 flex-grow">
              <div className="flex flex-col px-6 py-6 bg-surface rounded-2xl border border-border-subtle">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-card rounded-full flex justify-center items-center text-primary shadow-sm">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-text-main">Email</h4>
                    <a href={`mailto:${profileData.email}`} className="text-muted hover:text-primary transition-colors">
                      {profileData.email}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-card rounded-full flex justify-center items-center text-primary shadow-sm">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-text-main">Location</h4>
                    <span className="text-muted">{profileData.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8"
          >
            <ContactForm />
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
