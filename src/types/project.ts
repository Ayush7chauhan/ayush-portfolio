export interface TechStack {
  name: string;
  icon?: string;
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  thumbnailUrl: string;
  galleryUrls: string[];
  category: 'Web App' | 'Mobile App' | 'Backend' | 'Full Stack' | 'Other';
  status: 'Completed' | 'In Progress' | 'Planned' | 'Ongoing';
  techStack: TechStack[];
  features: ProjectFeature[];
  tags?: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  year: string;
}
