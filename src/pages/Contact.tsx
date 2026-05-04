import React, { useEffect } from 'react';
import { ContactSection } from '../components/sections/contact/ContactSection';

export const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-card">
      {/* The ContactSection handles all the UI for the contact page */}
      <ContactSection />
    </div>
  );
};
