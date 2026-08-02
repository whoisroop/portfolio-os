import type { ComponentType } from 'react';
import { 
  IconAbout, IconProjects, IconSkills, IconExperience,
  IconEducation, IconResume, IconContact, IconTerminal
} from '@/components/ui/FlaticonIcons';

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  github: string;
  demo: string;
  category: 'frontend' | 'backend' | 'fullstack' | 'mobile';
}

export interface Skill {
  name: string;
  level: number;
  icon: ComponentType<{ size?: number; className?: string }>;
  color: string;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Experience {
  company: string;
  position: string;
  dates: string;
  responsibilities: string[];
  technologies: string[];
  logo: string;
}

export interface Education {
  institution: string;
  degree: string;
  year: string;
  coursework: string[];
  achievements: string[];
  logo: string;
}

export interface DesktopIcon {
  id: string;
  label: string;
  icon: ComponentType<{ size?: number; className?: string }>;
  color: string;
  windowId: string;
}

export const portfolioData = {
  name: "Alex Chen",
  title: "Full-Stack Software Developer",
  tagline: "Building elegant solutions to complex problems",
  location: "San Francisco, CA",
  email: "alex@example.com",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  twitter: "https://twitter.com",
  website: "https://alexchen.dev",
  
  about: {
    bio: `I'm a passionate full-stack developer with 6+ years of experience crafting 
    delightful digital experiences. I specialize in building performant web applications 
    using modern technologies like React, TypeScript, and Node.js. When I'm not coding, 
    you'll find me exploring new technologies, contributing to open-source projects, 
    or writing technical blog posts.`,
    interests: ["Open Source", "UI/UX Design", "Retro Computing", "Photography", "Coffee Brewing"],
    philosophy: "Code should be as elegant as it is functional. Every line tells a story."
  },

  projects: [
    {
      id: "1",
      title: "CloudBoard",
      description: "A real-time collaborative whiteboard with infinite canvas, supporting multi-user editing, chat, and export to multiple formats.",
      image: "",
      technologies: ["React", "TypeScript", "WebSocket", "Canvas API", "Node.js"],
      github: "https://github.com",
      demo: "https://demo.example.com",
      category: "fullstack"
    },
    {
      id: "2",
      title: "PixelFlow",
      description: "A design-to-code tool that converts Figma designs into production-ready React components with AI assistance.",
      image: "",
      technologies: ["Next.js", "Python", "TensorFlow", "PostgreSQL", "Redis"],
      github: "https://github.com",
      demo: "https://demo.example.com",
      category: "fullstack"
    },
    {
      id: "3",
      title: "TaskVault",
      description: "A privacy-first task management app with end-to-end encryption, offline support, and natural language processing.",
      image: "",
      technologies: ["React Native", "TypeScript", "SQLite", "Crypto API"],
      github: "https://github.com",
      demo: "https://demo.example.com",
      category: "mobile"
    },
    {
      id: "4",
      title: "DevMetrics",
      description: "An analytics dashboard for engineering teams, tracking code quality, velocity, and team health metrics.",
      image: "",
      technologies: ["Vue.js", "D3.js", "Go", "ClickHouse", "Docker"],
      github: "https://github.com",
      demo: "https://demo.example.com",
      category: "frontend"
    },
    {
      id: "5",
      title: "SynthWave API",
      description: "A high-performance REST API framework with built-in rate limiting, caching, and automatic OpenAPI documentation.",
      image: "",
      technologies: ["Rust", "Actix", "PostgreSQL", "Redis", "Docker"],
      github: "https://github.com",
      demo: "https://demo.example.com",
      category: "backend"
    }
  ] as Project[],

  skillCategories: [
    {
      title: "Frontend",
      skills: [
        { name: "React", level: 95, icon: IconProjects, color: "#61DAFB" },
        { name: "TypeScript", level: 90, icon: IconProjects, color: "#3178C6" },
        { name: "Next.js", level: 88, icon: IconProjects, color: "#000000" },
        { name: "Vue.js", level: 80, icon: IconProjects, color: "#4FC08D" },
        { name: "Tailwind CSS", level: 92, icon: IconSkills, color: "#06B6D4" },
        { name: "Framer Motion", level: 85, icon: IconSkills, color: "#FF0055" },
      ]
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", level: 90, icon: IconTerminal, color: "#339933" },
        { name: "Python", level: 85, icon: IconTerminal, color: "#3776AB" },
        { name: "Go", level: 75, icon: IconTerminal, color: "#00ADD8" },
        { name: "Rust", level: 65, icon: IconTerminal, color: "#000000" },
        { name: "GraphQL", level: 82, icon: IconTerminal, color: "#E10098" },
      ]
    },
    {
      title: "Mobile",
      skills: [
        { name: "React Native", level: 85, icon: IconProjects, color: "#61DAFB" },
        { name: "Flutter", level: 70, icon: IconProjects, color: "#02569B" },
        { name: "SwiftUI", level: 60, icon: IconProjects, color: "#F05138" },
      ]
    },
    {
      title: "Cloud & DevOps",
      skills: [
        { name: "AWS", level: 82, icon: IconSkills, color: "#FF9900" },
        { name: "Docker", level: 88, icon: IconSkills, color: "#2496ED" },
        { name: "Kubernetes", level: 72, icon: IconSkills, color: "#326CE5" },
        { name: "CI/CD", level: 85, icon: IconSkills, color: "#4285F4" },
        { name: "Terraform", level: 68, icon: IconSkills, color: "#7B42BC" },
      ]
    },
    {
      title: "Databases",
      skills: [
        { name: "PostgreSQL", level: 88, icon: IconResume, color: "#4169E1" },
        { name: "MongoDB", level: 80, icon: IconResume, color: "#47A248" },
        { name: "Redis", level: 82, icon: IconResume, color: "#DC382D" },
        { name: "ClickHouse", level: 70, icon: IconResume, color: "#FFCC01" },
      ]
    },
    {
      title: "Tools & Others",
      skills: [
        { name: "Git", level: 95, icon: IconSkills, color: "#F05032" },
        { name: "Linux", level: 85, icon: IconTerminal, color: "#FCC624" },
        { name: "Figma", level: 75, icon: IconSkills, color: "#F24E1E" },
        { name: "Neovim", level: 80, icon: IconTerminal, color: "#57A143" },
      ]
    }
  ] as SkillCategory[],

  experience: [
    {
      company: "TechCorp Inc.",
      position: "Senior Frontend Engineer",
      dates: "2022 - Present",
      responsibilities: [
        "Led the migration of a legacy codebase to React and TypeScript",
        "Architected a component library used by 5 product teams",
        "Mentored 4 junior developers through structured code reviews",
        "Reduced bundle size by 40% through code splitting and tree shaking"
      ],
      technologies: ["React", "TypeScript", "Next.js", "GraphQL"],
      logo: ""
    },
    {
      company: "StartupXYZ",
      position: "Full-Stack Developer",
      dates: "2020 - 2022",
      responsibilities: [
        "Built a real-time collaboration platform from the ground up",
        "Designed and implemented RESTful APIs serving 100K+ daily users",
        "Integrated payment processing handling $2M+ monthly transactions",
        "Implemented comprehensive test suites achieving 90%+ coverage"
      ],
      technologies: ["Node.js", "React", "PostgreSQL", "AWS"],
      logo: ""
    },
    {
      company: "DigitalAgency Co.",
      position: "Frontend Developer",
      dates: "2018 - 2020",
      responsibilities: [
        "Developed responsive web applications for Fortune 500 clients",
        "Created interactive data visualizations using D3.js",
        "Optimized Core Web Vitals improving Lighthouse scores by 30%"
      ],
      technologies: ["Vue.js", "JavaScript", "SCSS", "D3.js"],
      logo: ""
    }
  ] as Experience[],

  education: [
    {
      institution: "UC Berkeley",
      degree: "B.S. Computer Science",
      year: "2014 - 2018",
      coursework: ["Data Structures", "Algorithms", "Operating Systems", "Computer Networks", "Database Systems"],
      achievements: ["Dean's List 2016-2018", "Hackathon Winner 2017"],
      logo: ""
    }
  ] as Education[],

  desktopIcons: [
    { id: "about", label: "About Me", icon: IconAbout, color: "#4F46E5", windowId: "about" },
    { id: "projects", label: "Projects", icon: IconProjects, color: "#7C3AED", windowId: "projects" },
    { id: "skills", label: "Skills", icon: IconSkills, color: "#0D9488", windowId: "skills" },
    { id: "experience", label: "Experience", icon: IconExperience, color: "#EA580C", windowId: "experience" },
    { id: "education", label: "Education", icon: IconEducation, color: "#DB2777", windowId: "education" },
    { id: "resume", label: "Resume", icon: IconResume, color: "#16A34A", windowId: "resume" },
    { id: "contact", label: "Contact", icon: IconContact, color: "#2563EB", windowId: "contact" },
    { id: "terminal", label: "Terminal", icon: IconTerminal, color: "#1E293B", windowId: "terminal" },
  ] as DesktopIcon[]
};

export const windowMeta: Record<string, { 
  title: string; 
  accentColor: string; 
  icon: ComponentType<{ size?: number; className?: string }>; 
  width: number; 
  height: number 
}> = {
  about: { title: "About Me", accentColor: "#4F46E5", icon: IconAbout, width: 580, height: 500 },
  projects: { title: "Projects", accentColor: "#7C3AED", icon: IconProjects, width: 750, height: 550 },
  skills: { title: "Skills", accentColor: "#0D9488", icon: IconSkills, width: 650, height: 500 },
  experience: { title: "Experience", accentColor: "#EA580C", icon: IconExperience, width: 620, height: 520 },
  education: { title: "Education", accentColor: "#DB2777", icon: IconEducation, width: 580, height: 480 },
  resume: { title: "Resume", accentColor: "#16A34A", icon: IconResume, width: 650, height: 580 },
  contact: { title: "Contact", accentColor: "#2563EB", icon: IconContact, width: 550, height: 520 },
  terminal: { title: "Terminal", accentColor: "#1E293B", icon: IconTerminal, width: 600, height: 420 },
};
