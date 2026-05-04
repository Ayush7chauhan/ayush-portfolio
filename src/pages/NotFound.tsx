import React from 'react';
import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import { Container } from '../components/common/Container';
import { Button } from '../components/common/Button';
import { SEO } from '../components/common/SEO';

export const NotFound = () => {
  return (
    <>
      <SEO title="Page Not Found" description="The requested page could not be found." />
      <div className="min-h-[80vh] flex items-center justify-center bg-bg-dark relative overflow-hidden">
        {/* Floating background elements */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <motion.div 
            animate={{ 
              y: [0, -20, 0],
              x: [0, 10, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/5 rounded-full blur-2xl"
          />
          <motion.div 
            animate={{ 
              y: [0, 30, 0],
              x: [0, -15, 0],
              rotate: [0, -5, 0]
            }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-accent/5 rounded-full blur-3xl"
          />
        </div>

        <Container className="text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 10 }}
            className="text-[12rem] md:text-[18rem] font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-slate-700/50 to-bg-dark tracking-tighter leading-none select-none drop-shadow-sm"
          >
            404
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="-mt-16 md:-mt-24 mb-10"
          >
            <h2 className="text-4xl font-bold text-text-main mb-4 tracking-tight">System Glitch!</h2>
            <p className="text-xl text-muted max-w-lg mx-auto">
              It looks like you've navigated into empty space. The page you are looking for has been moved or deeply refactored.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Button asLink to="/" size="lg" leftIcon={<Home size={18} />}>
              Return to Base
            </Button>
          </motion.div>
        </Container>
      </div>
    </>
  );
};
