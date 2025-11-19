// Fix: Import React to resolve the "Cannot find namespace 'React'" error.
import React from 'react';

export enum SkillCategory {
  LANGUAGE = 'Languages',
  FRAMEWORK = 'Frameworks & Libs',
  TOOL = 'Tools & Platforms',
}

export interface Skill {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  category: SkillCategory;
}

export enum ProjectCategory {
    WEB = 'Web App',
    AI = 'AI Integration',
    FINANCE = 'Financial Tool',
}

export interface Project {
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  category: ProjectCategory;
  image: string;
  liveUrl?: string;
  githubUrl: string;
}

export interface ResumeItem {
  date: string;
  title: string;
  company: string;
  description: string;
}

export interface BlogArticle {
    title: string;
    summary: string;
    date: string;
    link: string;
    coverImage?: string;
    readingTime?: string;
    tags?: string[];
}