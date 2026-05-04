import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Code, Layers, Briefcase, GraduationCap } from 'lucide-react';
import { Container } from '../../common/Container';
import { Button } from '../../common/Button';
import { profileData } from '../../../data/profileData';
import { socialLinks } from '../../../data/socialLinks';
import { SocialIcon } from '../../common/SocialIcon';
import { useTypewriter } from '../../../hooks/useTypewriter';

const TypewriterText = ({ words }: { words: string[] }) => {
  const text = useTypewriter(words);
  return (
    <span className="inline-block min-w-[280px]">
      {text}
      <span className="inline-block w-[3px] h-[1em] bg-primary ml-1 animate-pulse align-middle -mt-1"></span>
    </span>
  );
};

export const HeroSection = () => {
  const [imgError, setImgError] = useState(false);
  const typingWords = ["Full Stack Developer", "React Developer", "Laravel Learner"];

  return (
    <section className="relative pt-4 pb-4 md:pt-16 md:pb-16 overflow-hidden flex items-center min-h-[90vh]">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      </div>

      <Container className="relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-start text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 border border-primary/20"
            >
              <span className="w-2 h-2 rounded-full bg-primary mr-2 animate-pulse"></span>
              {profileData.availability}
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-extrabold text-text-main tracking-tight mb-4 leading-[1.1]">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">{profileData.name}</span>
            </h1>

            <h2 className="text-2xl md:text-3xl font-medium text-text-main mb-6 flex items-center h-10">
              <TypewriterText words={typingWords} />
            </h2>

            <p className="text-lg text-muted mb-6 max-w-xl leading-relaxed">
              {profileData.tagline}
            </p>

            {/* Currently Working On Banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mb-10 w-full max-w-lg"
            >
              <div className="bg-gradient-to-r from-primary/10 to-accent/5 border border-primary/20 rounded-2xl p-4 flex gap-4 items-center hover:border-primary/40 transition-colors cursor-pointer" onClick={() => { document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}>
                <div className="w-12 h-12 rounded-xl bg-surface shadow-sm border border-border-subtle flex items-center justify-center text-primary flex-shrink-0 relative overflow-hidden">
                  <div className="absolute inset-0 bg-primary/10 animate-pulse"></div>
                  <Code size={24} className="relative z-10" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-text-main flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                    </span>
                    Currently Working On
                  </h4>
                  <p className="text-sm text-muted mt-0.5 line-clamp-1">Merchant Inventory Management Service</p>
                </div>
                <ArrowRight size={16} className="ml-auto text-muted" />
              </div>
            </motion.div>

            {/* Mini Stats Section */}
            <div className="grid grid-cols-2 gap-4 mb-10 w-full max-w-lg">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border-subtle">
                <div className="p-2 bg-primary/10 rounded-lg text-primary"><Briefcase size={20} /></div>
                <div><p className="text-sm font-bold text-text-main">3+ Projects</p><p className="text-xs text-muted">Completed</p></div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border-subtle">
                <div className="p-2 bg-accent/10 rounded-lg text-accent"><Code size={20} /></div>
                <div><p className="text-sm font-bold text-text-main">10+ Skills</p><p className="text-xs text-muted">Mastered</p></div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border-subtle">
                <div className="p-2 bg-violet-500/10 rounded-lg text-violet-400"><GraduationCap size={20} /></div>
                <div><p className="text-sm font-bold text-text-main">MCA Student</p><p className="text-xs text-muted">Sem 4</p></div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border-subtle">
                <div className="p-2 bg-orange-500/10 rounded-lg text-orange-400"><Layers size={20} /></div>
                <div><p className="text-sm font-bold text-text-main">Full Stack</p><p className="text-xs text-muted">Architecture</p></div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mb-10">
              <Button asLink to="/projects" rightIcon={<ArrowRight size={18} />}>
                View My Work
              </Button>
              <Button asLink href={profileData.resumeUrl} variant="outline" leftIcon={<Download size={18} />}>
                Download Resume
              </Button>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold text-muted uppercase tracking-widest mr-2">Connect:</span>
              <div className="flex bg-card shadow-sm border border-border-subtle rounded-full px-2 py-1">
                {socialLinks.map((link) => (
                  <SocialIcon key={link.platform} platform={link.platform} url={link.url} />
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:ml-auto w-full max-w-md mx-auto mt-10 lg:mt-0"
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl border-[6px] border-surface bg-card transform rotate-3 hover:rotate-0 transition-transform duration-500 group">
              {/* Fallback state explicitly managed */}
              {imgError ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-card text-muted">
                  <div className="w-32 h-32 rounded-full border-4 border-border-subtle flex items-center justify-center mb-4 bg-surface">
                    <span className="text-5xl font-bold text-slate-700">A</span>
                  </div>
                  <span className="text-sm font-medium">Ayush Chauhan</span>
                </div>
              ) : (
                <img
                  src={profileData.avatarUrl}
                  alt={profileData.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={() => setImgError(true)}
                />
              )}
            </div>
            {/* Decorative dots pattern */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-[radial-gradient(var(--color-primary)_2px,transparent_2px)] opacity-20 [background-size:10px_10px] -z-10"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[radial-gradient(var(--color-accent)_2px,transparent_2px)] opacity-20 [background-size:10px_10px] -z-10"></div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
