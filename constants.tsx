import React from 'react';
import {
  SiCplusplus,
  SiPython,
  SiJavascript,
  SiReact,
  SiHtml5,
  SiCss3,
  SiBootstrap,
  SiSpringboot,
  SiApachekafka,
} from 'react-icons/si';
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaInstagram,
  FaJava,
  FaDatabase,
  FaUsers,
  FaComments,
  FaTasks,
  FaClock,
  FaProjectDiagram,
  FaCubes,
  FaDesktop,
  FaChartBar,
} from 'react-icons/fa';
import { TbApi, TbBrain, TbPlugConnected } from 'react-icons/tb';
import type { NavLink, Project, Skill } from './types';
import {
  PROFILE,
  SOCIALS,
  EDUCATION,
  CERTIFICATIONS,
  LEETCODE_SOLVED,
} from './data/profile';

type IconComponent = React.FC<{ className?: string }>;

// Builds a coloured skill icon component from a react-icons component.
const makeIcon = (
  Icon: React.ComponentType<{ className?: string }>,
  color: string
): IconComponent => ({ className = 'h-12 w-12' }) => (
  <Icon className={`${className} ${color}`} />
);

// --- Skill icons ------------------------------------------------------------
const JavaIcon = makeIcon(FaJava, 'text-[#E76F00]');
const CppIcon = makeIcon(SiCplusplus, 'text-[#00599C]');
const PythonIcon = makeIcon(SiPython, 'text-[#3776ab]');
const JavaScriptIcon = makeIcon(SiJavascript, 'text-[#F0DB4F]');
const SqlIcon = makeIcon(FaDatabase, 'text-[#0EA5E9]');
const ReactIcon = makeIcon(SiReact, 'text-[#61DAFB]');
const HTMLIcon = makeIcon(SiHtml5, 'text-[#E34F26]');
const CSSIcon = makeIcon(SiCss3, 'text-[#1572B6]');
const BootstrapIcon = makeIcon(SiBootstrap, 'text-[#7952B3]');
const SpringBootIcon = makeIcon(SiSpringboot, 'text-[#6DB33F]');
const RestApiIcon = makeIcon(TbApi, 'text-[#0EA5E9]');
const KafkaIcon = makeIcon(SiApachekafka, 'text-black dark:text-white');
const H2Icon = makeIcon(FaDatabase, 'text-[#1E88E5]');
const WebSocketIcon = makeIcon(TbPlugConnected, 'text-[#10B981]');
const DataAnalysisIcon = makeIcon(FaChartBar, 'text-[#F59E0B]');
const NlpIcon = makeIcon(TbBrain, 'text-[#A855F7]');
const DsaIcon = makeIcon(FaProjectDiagram, 'text-[#6366F1]');
const OopIcon = makeIcon(FaCubes, 'text-[#14B8A6]');
const DbmsIcon = makeIcon(FaDatabase, 'text-[#8B5CF6]');
const OsIcon = makeIcon(FaDesktop, 'text-[#64748B]');
const LeadershipIcon = makeIcon(FaUsers, 'text-[#EC4899]');
const CommunicationIcon = makeIcon(FaComments, 'text-[#06B6D4]');
const ProjectMgmtIcon = makeIcon(FaTasks, 'text-[#F97316]');
const TimeMgmtIcon = makeIcon(FaClock, 'text-[#22C55E]');

// --- Contact and social icons ----------------------------------------------
const MailIcon: IconComponent = ({ className = 'h-8 w-8' }) => <HiMail className={className} />;
const PhoneIcon: IconComponent = ({ className = 'h-8 w-8' }) => <HiPhone className={className} />;
const LocationIcon: IconComponent = ({ className = 'h-8 w-8' }) => (
  <HiLocationMarker className={className} />
);
const GithubIcon: IconComponent = ({ className = 'h-6 w-6' }) => <FaGithub className={className} />;
const LinkedInIcon: IconComponent = ({ className = 'h-6 w-6' }) => (
  <FaLinkedin className={className} />
);
const InstagramIcon: IconComponent = ({ className = 'h-6 w-6' }) => (
  <FaInstagram className={className} />
);
const TwitterIcon: IconComponent = ({ className = 'h-6 w-6' }) => (
  <FaTwitter className={className} />
);

export const SKILL_ICON_MAP: Record<string, IconComponent> = {
  Java: JavaIcon,
  'C++': CppIcon,
  Python: PythonIcon,
  JavaScript: JavaScriptIcon,
  SQL: SqlIcon,
  React: ReactIcon,
  HTML5: HTMLIcon,
  CSS3: CSSIcon,
  Bootstrap: BootstrapIcon,
  'Spring Boot': SpringBootIcon,
  'REST APIs': RestApiIcon,
  'REST API': RestApiIcon,
  'Apache Kafka': KafkaIcon,
  'H2 Database': H2Icon,
  WebSocket: WebSocketIcon,
  'Data Analysis': DataAnalysisIcon,
  NLP: NlpIcon,
  'Data Structures & Algorithms': DsaIcon,
  OOP: OopIcon,
  DBMS: DbmsIcon,
  'Operating Systems': OsIcon,
  Leadership: LeadershipIcon,
  Communication: CommunicationIcon,
  'Project Management': ProjectMgmtIcon,
  'Time Management': TimeMgmtIcon,
};

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

// Links that are still "[ADD ...]" placeholders are shown as disabled items.
export const SOCIAL_LINKS = [
  { name: 'GitHub', href: SOCIALS.github, icon: <GithubIcon /> },
  { name: 'LinkedIn', href: SOCIALS.linkedin, icon: <LinkedInIcon /> },
  { name: 'Instagram', href: SOCIALS.instagram, icon: <InstagramIcon /> },
  { name: 'Twitter', href: SOCIALS.twitter, icon: <TwitterIcon /> },
];

export const CONTACT_INFO = [
  { label: 'Email Me', value: PROFILE.email, href: `mailto:${PROFILE.email}`, icon: <MailIcon /> },
  { label: 'Call Me', value: PROFILE.phone, href: PROFILE.phoneHref, icon: <PhoneIcon /> },
  { label: 'Location', value: PROFILE.location, href: '#', icon: <LocationIcon /> },
];

// Skill names and groups come straight from the resume. No proficiency levels
// or years of experience are shown anywhere on the site.
export const SKILLS: Skill[] = [
  // Languages
  { name: 'Java', icon: <JavaIcon />, category: 'Languages', description: 'Object-oriented language I use for DSA practice and Spring Boot backends.', isCore: true },
  { name: 'C++', icon: <CppIcon />, category: 'Languages', description: 'General-purpose, high-performance programming language.' },
  { name: 'Python', icon: <PythonIcon />, category: 'Languages', description: 'Used in AttendanceIQ and for data and AI work.', isCore: true },
  { name: 'JavaScript', icon: <JavaScriptIcon />, category: 'Languages', description: 'Language of the web, used for frontend logic and in React.' },
  { name: 'SQL', icon: <SqlIcon />, category: 'Languages', description: 'Query language for relational databases.' },

  // Web & Backend
  { name: 'React', icon: <ReactIcon />, category: 'Web & Backend', description: 'Library for building user interfaces; used in MyBlog and the Resume Matcher.', isCore: true },
  { name: 'HTML5', icon: <HTMLIcon />, category: 'Web & Backend', description: 'Markup language of the web; the Geolocation API is used in AttendanceIQ.' },
  { name: 'CSS3', icon: <CSSIcon />, category: 'Web & Backend', description: 'Stylesheet language for designing web pages.' },
  { name: 'Bootstrap', icon: <BootstrapIcon />, category: 'Web & Backend', description: 'CSS framework for building responsive layouts.' },
  { name: 'Spring Boot', icon: <SpringBootIcon />, category: 'Web & Backend', description: 'Java framework for REST backends; used in MyBlog and the Resume Matcher.', isCore: true },
  { name: 'REST APIs', icon: <RestApiIcon />, category: 'Web & Backend', description: 'Connecting React frontends to Spring Boot backends.' },
  { name: 'Apache Kafka', icon: <KafkaIcon />, category: 'Web & Backend', description: 'Event streaming platform; worked with it in the JPMorgan Chase job simulation.' },
  { name: 'H2 Database', icon: <H2Icon />, category: 'Web & Backend', description: 'Lightweight Java SQL database; used in the JPMorgan Chase job simulation.' },
  { name: 'WebSocket', icon: <WebSocketIcon />, category: 'Web & Backend', description: 'Protocol for real-time, two-way communication.' },

  // AI & Data
  { name: 'Data Analysis', icon: <DataAnalysisIcon />, category: 'AI & Data', description: 'Explored in the Deloitte data analytics job simulation.' },
  { name: 'NLP', icon: <NlpIcon />, category: 'AI & Data', description: 'Natural language processing for resume parsing and match scoring.' },

  // Core CS
  { name: 'Data Structures & Algorithms', icon: <DsaIcon />, category: 'Core CS', description: `${LEETCODE_SOLVED}+ LeetCode problems solved in Java.` },
  { name: 'OOP', icon: <OopIcon />, category: 'Core CS', description: 'Object-oriented programming concepts.' },
  { name: 'DBMS', icon: <DbmsIcon />, category: 'Core CS', description: 'Database management system concepts.' },
  { name: 'Operating Systems', icon: <OsIcon />, category: 'Core CS', description: 'Operating systems concepts.' },

  // Soft Skills
  { name: 'Leadership', icon: <LeadershipIcon />, category: 'Soft Skills', description: 'Guiding and working effectively with a team.' },
  { name: 'Communication', icon: <CommunicationIcon />, category: 'Soft Skills', description: 'Explaining ideas clearly in English and Hindi.' },
  { name: 'Project Management', icon: <ProjectMgmtIcon />, category: 'Soft Skills', description: 'Planning and organising project work.' },
  { name: 'Time Management', icon: <TimeMgmtIcon />, category: 'Soft Skills', description: 'Prioritising tasks and meeting deadlines.' },
];

// Neutral placeholder shown until real screenshots are added.
export const PROJECT_PLACEHOLDER_IMAGE = '/assets/project-placeholder.svg';

export const PROJECTS: Project[] = [
    {
    title: 'AI Voice Agent',
    description: 'A voice agent powered by the Gemini API that handles calls, books appointments and shows activity on a dashboard.',
    longDescription:
      'The AI Voice Agent is a business-focused project, currently in progress. It uses the Gemini API as its language model to understand callers, handle calls and book appointments, with a dashboard to view the activity.',
    features: [
      'Call handling powered by the Gemini API',
      'Appointment booking',
      'Dashboard to view calls and appointments',
    ],
    imageUrl: '/assets/voice-agent-dashboard.png',
    screenshots: ['/assets/voice-agent-dashboard.png'],
    techStack: ['Gemini API'],
    githubUrl: '[ADD AI VOICE AGENT GITHUB URL]',
    liveUrl: 'https://ai-voice-agent-d6oy.vercel.app',
    category: 'AI / NLP',
    status: 'In Progress',
  },
  {
    title: 'AttendanceIQ: QR & GPS Attendance System',
    description: 'A web app that marks attendance by QR scan, with location verification using the HTML5 Geolocation API.',
    longDescription:
      'AttendanceIQ marks attendance when a user scans a QR code, and verifies their location with the HTML5 Geolocation API. QR tokens are signed with HMAC to protect against tampering and proxy attendance, and the app is served over HTTPS using pyOpenSSL.',
    features: [
      'Attendance marked by scanning a QR code (jsQR)',
      'Location verification with the HTML5 Geolocation API',
      'HMAC-signed QR tokens to protect against tampering and proxy attendance',
      'Served over HTTPS using pyOpenSSL',
    ],
    imageUrl: PROJECT_PLACEHOLDER_IMAGE,
    screenshots: [],
    techStack: ['Python', 'JavaScript', 'HTML5', 'jsQR', 'pyOpenSSL'],
    githubUrl: '[ADD ATTENDANCEIQ GITHUB URL]',
    liveUrl: '[ADD ATTENDANCEIQ LIVE URL]',
    category: 'Web App',
  },
  {
    title: 'MyBlog: Full-Stack Blog Platform',
    description: 'A full-stack blog platform with a React frontend and a Spring Boot backend connected through RESTful APIs.',
    longDescription:
      'MyBlog is a full-stack blog platform. The frontend is built with React and the backend with Spring Boot, and the two are connected through RESTful APIs.',
    features: [
      'React frontend',
      'Spring Boot backend',
      'RESTful APIs connecting the frontend and backend',
    ],
    imageUrl: PROJECT_PLACEHOLDER_IMAGE,
    screenshots: [],
    techStack: ['React', 'Spring Boot', 'REST API'],
    githubUrl: '[ADD MYBLOG GITHUB URL]',
    liveUrl: '[ADD MYBLOG LIVE URL]',
    category: 'Full-Stack',
  },
  {
    title: 'AI-Powered Resume & Job Matcher',
    description: 'A full-stack app that parses resumes using NLP and calculates a match score against job descriptions.',
    longDescription:
      'The AI-Powered Resume & Job Matcher is a full-stack app, currently in progress. It parses resumes using NLP and calculates a match score against a job description.',
    features: [
      'Resume parsing using NLP',
      'Match score calculated against job descriptions',
      'React frontend with a Spring Boot backend',
    ],
    imageUrl: PROJECT_PLACEHOLDER_IMAGE,
    screenshots: [],
    techStack: ['React', 'Spring Boot', 'NLP'],
    githubUrl: '[ADD RESUME MATCHER GITHUB URL]',
    liveUrl: '[ADD RESUME MATCHER LIVE URL]',
    category: 'AI / NLP',
    status: 'In Progress',
  },
];

// Context used by the optional Gemini chatbot. Built from the same data as the site.
export const PORTFOLIO_CONTEXT = `
${PROFILE.name} is a third-year B.Tech Computer Engineering student interested in Software Development, AI, Data Science and Data Analytics. He is building full-stack projects with React and Spring Boot. He has no professional work experience; his job simulations are not internships or jobs.

Personal Information:
- Name: ${PROFILE.name}
- Title: ${PROFILE.title}
- Location: ${PROFILE.location}
- Email: ${PROFILE.email}
- Phone: ${PROFILE.phone}
- LinkedIn: ${SOCIALS.linkedin}
- Languages spoken: ${PROFILE.spokenLanguages}
- Goal: ${PROFILE.goal}

Education:
- ${EDUCATION.degree}, ${EDUCATION.institution}, ${EDUCATION.university}, ${EDUCATION.duration}, CGPA ${EDUCATION.cgpa}

Skills:
${(['Languages', 'Web & Backend', 'AI & Data', 'Core CS', 'Soft Skills'] as const)
  .map((cat) => `- ${cat}: ${SKILLS.filter((s) => s.category === cat).map((s) => s.name).join(', ')}`)
  .join('\n')}
- DSA: ${LEETCODE_SOLVED}+ LeetCode problems solved in Java

Projects:
${PROJECTS.map((p, i) => `${i + 1}. ${p.title}${p.status ? ` (${p.status})` : ''} - ${p.description} Tech: ${p.techStack.join(', ')}`).join('\n')}

Certifications and Job Simulations:
${CERTIFICATIONS.map((c) => `- ${c.title}, ${c.issuer}${c.date.startsWith('[') ? '' : `, ${c.date}`}${c.focus ? ` (${c.focus})` : ''}`).join('\n')}
`;
