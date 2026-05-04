import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HeroSection } from '../components/sections/hero/HeroSection';
import { AboutSection } from '../components/sections/about/AboutSection';
import { SkillsSection } from '../components/sections/skills/SkillsSection';
import { EducationSection } from '../components/sections/education/EducationSection';
import { ProjectsSection } from '../components/sections/projects/ProjectsSection';
import { ContactSection } from '../components/sections/contact/ContactSection';
import { Reveal } from '../components/common/Reveal';

export const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        // slight scroll delay for components to render
        setTimeout(() => element.scrollIntoView({ behavior: 'smooth' }), 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <>
      <Reveal><HeroSection /></Reveal>
      <Reveal><AboutSection /></Reveal>
      <Reveal><SkillsSection /></Reveal>
      <Reveal><EducationSection /></Reveal>
      <Reveal><ProjectsSection /></Reveal>
      <Reveal><ContactSection /></Reveal>
    </>
  );
};
