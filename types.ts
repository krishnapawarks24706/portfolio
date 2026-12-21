import React from 'react';

export interface NavLink {
  name: string;
  href: string;
}

export type SkillCategory =
  | 'Languages'
  | 'Web & Backend'
  | 'AI & Data'
  | 'Core CS'
  | 'Soft Skills';

export interface Skill {
  name: string;
  icon: React.ReactNode;
  category: SkillCategory;
  description?: string;
  isCore?: boolean;
}

export type ProjectCategory = 'Full-Stack' | 'Web App' | 'AI / NLP';
export type ProjectStatus = 'Completed' | 'In Progress';

export interface Project {
  title: string;
  description: string;
  longDescription: string;
  features: string[];
  imageUrl: string;
  screenshots: string[];
  techStack: string[];
  /** Real URL, or a "[ADD ...]" placeholder */
  githubUrl: string;
  /** Real URL, or a "[ADD ...]" placeholder */
  liveUrl?: string;
  category: ProjectCategory;
  status?: ProjectStatus;
  isFeatured?: boolean;
}

export interface Message {
    sender: 'user' | 'bot';
    text: string;
}
