import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { Container } from '../common/Container';
import { useTheme } from '../../hooks/useTheme';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/#about', label: 'About' },
  { path: '/#skills', label: 'Skills' },
  { path: '/#education', label: 'Education' },
  { path: '/#contact', label: 'Contact' },
  { path: '/#projects', label: 'Projects' },
  { path: '/resume', label: 'Resume' },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState('');
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 20);

      if (location.pathname === '/') {
        // Order from bottom to top to detect the current section correctly
        const sections = ['contact', 'projects', 'education', 'skills', 'about'];
        let currentHash = '';

        for (const section of sections) {
          const element = document.getElementById(section);
          if (element && currentScrollY >= element.offsetTop - 150) {
            currentHash = '#' + section;
            break;
          }
        }
        setActiveHash(currentHash);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  // Sync activeHash with URL hash on navigation
  useEffect(() => {
    setActiveHash(location.hash);
  }, [location.hash]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? 'bg-surface/80 backdrop-blur-md shadow-lg py-2 border-b border-border-subtle/50'
          : 'bg-transparent py-2'
          }`}
      >
        <Container>
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="text-2xl font-bold tracking-tighter text-text-main group"
            >
              Ayush<span className="text-primary group-hover:text-blue-400 transition-colors">.dev</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => {
                const isActive = link.path === '/'
                  ? location.pathname === '/' && activeHash === ''
                  : location.pathname === link.path || location.pathname + activeHash === link.path;

                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`text-sm font-medium transition-colors hover:text-primary relative ${isActive ? 'text-primary' : 'text-muted'
                      }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-primary rounded-full"
                        initial={false}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              {/* Theme Toggle Button */}
              <button
                onClick={toggleTheme}
                aria-label="Toggle Theme"
                className="p-2 rounded-full text-muted hover:bg-slate-200/50 dark:hover:bg-surface/50 hover:text-primary transition-colors focus:outline-none"
              >
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>

            {/* Mobile Menu & Theme Button */}
            <div className="flex items-center md:hidden space-x-2">
              <button
                onClick={toggleTheme}
                aria-label="Toggle Theme"
                className="p-2 rounded-full text-muted hover:bg-slate-200/50 dark:hover:bg-surface/50 hover:text-primary transition-colors focus:outline-none"
              >
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              <button
                className="text-muted hover:text-primary p-2 transition-colors focus:outline-none"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-surface/95 backdrop-blur-md pt-24 px-6 md:hidden border-b border-border-subtle"
          >
            <nav className="flex flex-col space-y-6 text-center">
              {navLinks.map((link) => {
                const isActive = link.path === '/'
                  ? location.pathname === '/' && activeHash === ''
                  : location.pathname === link.path || location.pathname + activeHash === link.path;

                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`text-2xl font-semibold transition-colors ${isActive ? 'text-primary' : 'text-muted'
                      }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
