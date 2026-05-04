import React from 'react';
import { Helmet } from 'react-helmet-async';
import { profileData } from '../../data/profileData';

interface SEOProps {
  title?: string;
  description?: string;
  type?: 'website' | 'article';
  url?: string;
  image?: string;
}

export const SEO: React.FC<SEOProps> = ({ 
  title, 
  description, 
  type = 'website',
  url = 'https://ayushchauhan.dev',
  image = '/og-image.png'
}) => {
  const defaultTitle = `${profileData.name} | ${profileData.role.split(' | ')[1]}`;
  const pageTitle = title ? `${title} | ${profileData.name}` : defaultTitle;
  const pageDescription = description || profileData.tagline;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
};
