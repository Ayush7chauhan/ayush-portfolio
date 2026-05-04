import React from 'react';
import { Mail, ExternalLink, Globe } from 'lucide-react';
import { FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';

interface SocialIconProps {
  platform: string;
  url: string;
  size?: number;
  className?: string;
}

export const SocialIcon: React.FC<SocialIconProps> = ({
  platform,
  url,
  size = 20,
  className = ''
}) => {
  const getIcon = () => {
    const p = platform.toLowerCase();
    switch (p) {
      case 'github': return <FiGithub size={size} />;
      case 'linkedin': return <FiLinkedin size={size} />;
      case 'twitter': return <FiTwitter size={size} />;
      case 'mail':
      case 'email': return <Mail size={size} />;
      case 'website': return <Globe size={size} />;
      default: return <ExternalLink size={size} />;
    }
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Link to ${platform}`}
      className={`text-muted hover:text-primary transition-colors duration-300 transform hover:scale-110 p-2 rounded-full hover:bg-primary/10 flex items-center justify-center ${className}`}
    >
      {getIcon()}
    </a>
  );
};
