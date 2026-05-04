export interface SocialLink {
  platform: string;
  url: string;
  icon: string; // We'll map this to a lucide-react icon
}

export interface UserProfile {
  name: string;
  role: string;
  tagline: string;
  bio: string[];
  email: string;
  location: string;
  avatarUrl: string;
  resumeUrl?: string;
  availability: 'Available' | 'Employed' | 'Open to offers';
}
