import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';
import { Container } from '../common/Container';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-border-subtle text-muted py-12 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute flex items-center justify-center -top-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl opacity-50"></div>
      </div>
      
      <Container className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-2xl font-bold text-white tracking-tighter mb-4 inline-block">
              Ayush<span className="text-primary">.dev</span>
            </Link>
            <p className="text-sm mt-2 text-muted max-w-xs">
              Building robust digital products with a focus on seamless user experiences and modern web standards.
            </p>
          </div>
          
          <div className="col-span-1 flex flex-col md:items-center">
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm flex flex-col md:items-start">
              <li><Link to="/#about" className="hover:text-primary transition-colors">About</Link></li>
              <li><Link to="/projects" className="hover:text-primary transition-colors">Projects</Link></li>
              <li><Link to="/resume" className="hover:text-primary transition-colors">Resume</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div className="col-span-1 flex flex-col md:items-end">
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="text-muted hover:text-white transition-colors transform hover:scale-110">
                <FiGithub size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-muted hover:text-white transition-colors transform hover:scale-110">
                <FiLinkedin size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-muted hover:text-white transition-colors transform hover:scale-110">
                <FiTwitter size={20} />
              </a>
              <a href="mailto:hello@example.com" className="text-muted hover:text-white transition-colors transform hover:scale-110">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border-subtle text-sm flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {currentYear} Ayush. All rights reserved.</p>
          <p className="mt-2 md:mt-0">
            Designed with <span className="text-red-500">♥</span> using React & Tailwind.
          </p>
        </div>
      </Container>
    </footer>
  );
};
