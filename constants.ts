import React from 'react';
import type { Project, Skill, ResumeItem, BlogArticle } from './types';
import { ProjectCategory, SkillCategory } from './types';
import { TypeScriptIcon, ReactIcon, NodeIcon, PythonIcon, TailwindIcon, GitIcon, DockerIcon, AWSIcon, FigmaIcon, JavascriptIcon, ExpressIcon } from './components/Icons';

export const PERSONAL_INFO = {
    name: "Rikin K Patel",
    role: "Software Developer",
    bio: "From ensuring customers had a smooth experience at the pump to engineering smooth user experiences on the web, my journey has been one of dedication and transformation. I'm a self-taught software developer with a passion for building elegant, efficient, and user-centric applications. My background in customer service taught me the importance of empathy and clear communication, principles I now code by. I thrive on challenges, love learning, and I'm excited to bring my unique perspective and relentless work ethic to a forward-thinking tech team.",
    avatar: "https://i.pravatar.cc/300?u=a042581f4e29026704d",
    email: "rikinpatel17902@gmail.com",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    twitter: "https://twitter.com",
    resumeUrl: "https://github.com", // Placeholder link to prevent errors
};

// Import additional icons
import { CodeIcon, DatabaseIcon, CloudIcon, MobileIcon, ToolsIcon } from './components/Icons';

// Icon component that uses Icons8 URLs
const Icons8Icon = (iconUrl: string): React.ComponentType<{ className?: string }> => {
  return ({ className }) => React.createElement('img', { src: iconUrl, alt: 'icon', className });
};

export const SKILLS: Skill[] = [
  // Languages
  { name: 'JavaScript', icon: Icons8Icon('https://img.icons8.com/color/96/javascript--v1.png'), category: SkillCategory.LANGUAGE },
  { name: 'TypeScript', icon: Icons8Icon('https://img.icons8.com/color/96/typescript.png'), category: SkillCategory.LANGUAGE },
  { name: 'Dart', icon: Icons8Icon('https://img.icons8.com/color/96/dart.png'), category: SkillCategory.LANGUAGE },
  { name: 'C#', icon: Icons8Icon('https://img.icons8.com/color/96/c-sharp-logo.png'), category: SkillCategory.LANGUAGE },
  { name: 'Java', icon: Icons8Icon('https://img.icons8.com/color/96/java-coffee-cup-logo--v1.png'), category: SkillCategory.LANGUAGE },
  { name: 'C++', icon: Icons8Icon('https://img.icons8.com/color/96/c-plus-plus-logo.png'), category: SkillCategory.LANGUAGE },
  { name: 'Swift', icon: Icons8Icon('https://img.icons8.com/color/96/swift.png'), category: SkillCategory.LANGUAGE },
  { name: 'Kotlin', icon: Icons8Icon('https://img.icons8.com/color/96/kotlin.png'), category: SkillCategory.LANGUAGE },
  { name: 'C', icon: Icons8Icon('https://img.icons8.com/color/96/c-programming.png'), category: SkillCategory.LANGUAGE },
  { name: 'HTML', icon: Icons8Icon('https://img.icons8.com/color/96/html-5--v1.png'), category: SkillCategory.LANGUAGE },
  { name: 'CSS', icon: Icons8Icon('https://img.icons8.com/color/96/css3.png'), category: SkillCategory.LANGUAGE },
  { name: 'Python', icon: Icons8Icon('https://img.icons8.com/color/96/python--v1.png'), category: SkillCategory.LANGUAGE },
  { name: 'SQL', icon: Icons8Icon('https://img.icons8.com/color/96/sql.png'), category: SkillCategory.LANGUAGE },
  
  // Frameworks & Libraries
  { name: 'React', icon: Icons8Icon('https://img.icons8.com/color/96/react-native.png'), category: SkillCategory.FRAMEWORK },
  { name: 'Next.js', icon: Icons8Icon('https://img.icons8.com/fluency/96/nextjs.png'), category: SkillCategory.FRAMEWORK },
  { name: 'Tailwind CSS', icon: Icons8Icon('https://img.icons8.com/color/96/tailwind_css.png'), category: SkillCategory.FRAMEWORK },
  { name: 'Node.js', icon: Icons8Icon('https://img.icons8.com/color/96/nodejs.png'), category: SkillCategory.FRAMEWORK },
  { name: 'Express', icon: ExpressIcon, category: SkillCategory.FRAMEWORK },
  { name: 'Flutter', icon: Icons8Icon('https://img.icons8.com/color/96/flutter.png'), category: SkillCategory.FRAMEWORK },
  { name: '.NET MAUI', icon: Icons8Icon('https://img.icons8.com/color/96/net-framework.png'), category: SkillCategory.FRAMEWORK },
  { name: 'Firebase', icon: Icons8Icon('https://img.icons8.com/color/96/firebase.png'), category: SkillCategory.FRAMEWORK },
  { name: 'Redis', icon: Icons8Icon('https://img.icons8.com/color/96/redis.png'), category: SkillCategory.FRAMEWORK },
  { name: 'PostgreSQL', icon: Icons8Icon('https://img.icons8.com/color/96/postgreesql.png'), category: SkillCategory.FRAMEWORK },
  { name: 'MongoDB', icon: Icons8Icon('https://img.icons8.com/color/96/mongodb.png'), category: SkillCategory.FRAMEWORK },
  
  // Tools & Platforms
  { name: 'Git', icon: Icons8Icon('https://img.icons8.com/color/96/git.png'), category: SkillCategory.TOOL },
  { name: 'Figma', icon: Icons8Icon('https://img.icons8.com/color/96/figma--v1.png'), category: SkillCategory.TOOL },
  { name: 'Illustrator', icon: Icons8Icon('https://img.icons8.com/color/96/adobe-illustrator--v1.png'), category: SkillCategory.TOOL },
  { name: 'VS Code', icon: Icons8Icon('https://img.icons8.com/color/96/visual-studio-code-2019.png'), category: SkillCategory.TOOL },
  { name: 'JetBrains', icon: Icons8Icon('https://img.icons8.com/color/96/jetbrains.png'), category: SkillCategory.TOOL },
  { name: 'Xcode', icon: Icons8Icon('https://img.icons8.com/color/96/xcode.png'), category: SkillCategory.TOOL },
  { name: 'Android Studio', icon: Icons8Icon('https://img.icons8.com/color/96/android-studio--v3.png'), category: SkillCategory.TOOL },
  { name: 'Postman', icon: Icons8Icon('https://img.icons8.com/dusk/96/postman-api.png'), category: SkillCategory.TOOL },
  { name: 'Render', icon: Icons8Icon('https://img.icons8.com/fluency/96/server.png'), category: SkillCategory.TOOL },
  { name: 'Netlify', icon: Icons8Icon('https://img.icons8.com/external-tal-revivo-color-tal-revivo/96/external-netlify-a-cloud-computing-company-that-offers-hosting-and-serverless-backend-services-for-static-websites-logo-color-tal-revivo.png'), category: SkillCategory.TOOL },
  { name: 'Vercel', icon: Icons8Icon('./assets/vercel-icon.png'), category: SkillCategory.TOOL },
  { name: 'GitHub', icon: Icons8Icon('https://img.icons8.com/color/96/github--v1.png'), category: SkillCategory.TOOL },
];

export const PROJECTS: Project[] = [
  {
    title: 'AI-Powered Budget Planner',
    description: 'A smart financial tool that uses AI to analyze spending habits and suggest personalized budgets.',
    longDescription: 'This project was born from my interest in investment planning. It connects to bank APIs to fetch transaction data, categorizes expenses using a custom-trained AI model, and provides users with actionable insights and a visual dashboard to track their financial health. The main challenge was ensuring data security and privacy, which was solved by implementing end-to-end encryption.',
    tags: ['React', 'Node.js', 'Gemini API', 'D3.js', 'PostgreSQL'],
    category: ProjectCategory.FINANCE,
    image: 'https://picsum.photos/seed/project1/800/600',
    liveUrl: PERSONAL_INFO.github,
    githubUrl: PERSONAL_INFO.github,
  },
  {
    title: 'Interactive Language Tutor',
    description: 'A web app for French learners featuring AI-driven conversation practice and grammar correction.',
    longDescription: 'As a French language learner myself, I wanted to build a tool that went beyond flashcards. This application uses a speech-to-text API and the Gemini API to create a conversational partner. It can hold a basic conversation, correct pronunciation mistakes, and explain grammatical concepts in context. It is built to be a fun and engaging way to practice a new language.',
    tags: ['TypeScript', 'React', 'Firebase', 'Gemini API', 'Web Speech API'],
    category: ProjectCategory.AI,
    image: 'https://picsum.photos/seed/project2/800/600',
    liveUrl: PERSONAL_INFO.github,
    githubUrl: PERSONAL_INFO.github,
  },
  {
    title: 'E-commerce Platform',
    description: 'A full-stack e-commerce website with features like product search, cart, and secure checkout.',
    longDescription: 'A classic portfolio project to demonstrate full-stack capabilities. This e-commerce site includes user authentication, product management for admins, a responsive and fast front-end for customers, and integration with a payment gateway like Stripe. I focused on creating a clean, intuitive UI and optimizing database queries for performance.',
    tags: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Stripe'],
    category: ProjectCategory.WEB,
    image: 'https://picsum.photos/seed/project3/800/600',
    liveUrl: PERSONAL_INFO.github,
    githubUrl: PERSONAL_INFO.github,
  },
];

export const RESUME_DATA: ResumeItem[] = [
    {
        date: '2023 - Present',
        title: 'Self-Taught Software Developer',
        company: 'Personal Growth',
        description: 'Dedicated over 20 hours a week to learning modern web development. Completed numerous online courses, tutorials, and built a portfolio of full-stack applications from scratch. Focused on mastering TypeScript, React, Node.js, and cloud deployment.',
    },
    {
        date: '2021 - 2023',
        title: 'Lead Customer Service Associate',
        company: 'Local Gas Station',
        description: 'Managed front-of-house operations, trained new employees, and handled customer relations. Developed strong problem-solving skills and the ability to work effectively under pressure, skills I now apply to debugging and software development.',
    },
    {
        date: '2020',
        title: 'Introduction to Computer Science',
        company: 'Online Course',
        description: 'Completed a foundational course in computer science which ignited my passion for programming and logical problem-solving. This was the first step in my journey to becoming a software developer.',
    }
];

export const BLOG_ARTICLES: BlogArticle[] = [
    {
        title: "How AI is Changing App Development",
        summary: "An exploration of how artificial intelligence is revolutionizing the way we build and develop modern applications, from code generation to testing and deployment.",
        date: "November 18, 2025",
        link: "https://medium.com/@rikinpatel17902/how-ai-is-changing-app-development-8ff6370ff433",
        coverImage: "https://miro.medium.com/v2/resize:fit:1400/format:webp/0*u2cWXyjQnOwGk2ON",
        readingTime: "5 min read time",
        tags: ["AI", "ArtificialIntelligence", "AppDevelopment", "MobileAppDevelopment", "SoftwareDevelopment", "TechTrends", "MachineLearning", "AppDesign", "LowCode", "EdgeComputing", "ConversationalAI", "VoiceInterfaces", "GenerativeAI", "Coding"],
    },
    // Add more articles here as you publish them on Medium
];
