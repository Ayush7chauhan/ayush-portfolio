import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface MainLayoutProps {
  children?: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-bg-dark text-text-main overflow-x-hidden selection:bg-primary/20">
      <Navbar />
      <main className="flex-grow pt-16 pb-12">
        {/* If children exist, render them, otherwise render react-router Outlet */}
        {children || <Outlet />}
      </main>
      <Footer />
    </div>
  );
};
