// ---------------------------------------------------------------------------
// Single source of truth for all personal portfolio content.
// Edit this file to update the name, contact details, links, education,
// certifications, projects copy and About text used across the site.
//
// Anything written like "[ADD ...]" is a PLACEHOLDER that still needs a real
// value. Placeholders are rendered as disabled / clearly marked items in the UI
// and are never turned into live links. Find them all with:
//   grep -rn "\[ADD " --include=*.ts --include=*.tsx --include=*.html .
// ---------------------------------------------------------------------------

/** True for values such as "[ADD GITHUB URL]" that have not been filled in yet. */
export const isPlaceholder = (value?: string | null): boolean =>
  typeof value === 'string' && /^\[ADD [^\]]+\]$/.test(value.trim());

export const PROFILE = {
  name: 'Krishna Nitin Pawar',
  firstName: 'Krishna',
  initials: 'KP',
  title: 'Software Developer (Full-Stack, AI interest)',
  location: 'Nashik, Maharashtra',
  email: 'krishnapawarks24706@gmail.com',
  phone: '9405595862',
  phoneHref: 'tel:+919405595862',
  spokenLanguages: 'English, Hindi',
  timezone: 'UTC+5:30 (IST)',
  goal: 'MNC roles in Software Development, AI, Data Science and Data Analytics',
  // Placeholder image (initials avatar). Replace with your own photo by saving it
  // as public/assets/profile.jpg and changing this path.
  photo: '/assets/profile.jpeg',
  // Resume PDF served from /public
  resumeUrl: '/Krishna_Pawar.pdf',
  resumeFileName: 'Krishna_Pawar.pdf',
} as const;

export const SOCIALS = {
  linkedin: 'https://www.linkedin.com/in/krishna-pawar-096bb4315',
  github: 'https://github.com/krishnapawarks24706',
  instagram: 'https://www.instagram.com/pawarkrishna_24/',
  twitter: '[ADD TWITTER URL]',
} as const;

export const EDUCATION = {
  degree: 'B.Tech in Computer Engineering',
  institution: "Vidyavardhini's College of Engineering and Technology",
  university: 'Mumbai University',
  city: 'Mumbai',
  duration: 'Expected May 2028',
  cgpa: '7.2',
  year: 'Third year',
} as const;

export const HERO_ROLES = [
  'A Software Developer.',
  'A Computer Engineering Student.',
  'Curious about AI & Data Science.',
  'Practicing DSA in Java.',
];

export const HERO_SUMMARY =
  "I'm a third-year B.Tech Computer Engineering student building full-stack projects with React and Spring Boot, with a growing interest in AI and Data Science.";

export const ABOUT_TAGLINE =
  'I enjoy building full-stack applications and learning how AI can make them smarter.';

export const ABOUT_TEXT = `I'm a third-year B.Tech Computer Engineering student at Vidyavardhini's College of Engineering and Technology (Mumbai University), with a strong interest in Software Development, AI and Data Science. I like turning ideas into working software, and I've been getting hands-on with Python, Java, React and Spring Boot along the way.

My projects so far include AttendanceIQ, a QR and GPS based attendance system that uses HMAC-signed tokens to guard against tampering and proxy attendance; MyBlog, a full-stack blog platform with a React frontend and a Spring Boot REST backend; and an AI-powered resume and job matcher that uses NLP to parse resumes and score them against job descriptions, which I'm still building.

Alongside projects, I practice data structures and algorithms in Java and have solved 100+ LeetCode problems. I have also completed job simulations with JPMorgan Chase & Co. and Deloitte on Forage, covering Kafka and REST API integration, and data analysis and forensic technology.

I'm aiming for MNC roles in Software Development, AI, Data Science and Data Analytics, where I can keep learning and contribute to real products.`;

export const LEETCODE_SOLVED = 100;

export type CertificateKind = 'Job Simulation' | 'Certificate' | 'Course' | 'Participation';

export interface Certification {
  title: string;
  issuer: string;
  kind: CertificateKind;
  /** Month/Year as stated, or "[ADD DATE]" */
  date: string;
  /** Short note on what it covered (only what was provided) */
  focus?: string;
  /** Credential link, or "[ADD CREDENTIAL URL]" */
  credentialUrl: string;
  /** Optional certificate image, e.g. '/certificates/jpmorgan.png' (file in public/certificates/) */
  image?: string;
}

// Job simulations are NOT work experience or internships. They are listed here
// as "Job Simulation" only.
export const CERTIFICATIONS: Certification[] = [
  {
    title: 'Software Engineering Job Simulation',
    issuer: 'JPMorgan Chase & Co. (Forage)',
    kind: 'Job Simulation',
    date: 'Jul 2026',
    focus: 'Kafka, H2, REST API integration',
    credentialUrl: '/certificates/jpmorgan.pdf',
  },
  {
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte (Forage)',
    kind: 'Job Simulation',
    date: 'Mar 2026',
    focus: 'Data analysis, forensic technology',
    credentialUrl: '/certificates/deloitte.pdf',
  },
  {
    title: 'Generative AI Fundamentals',
    issuer: 'Databricks',
    kind: 'Certificate',
    date: 'dec 2026',
    credentialUrl: '/certificates/databricks.pdf',
  },
  {
    title: 'Apply AI at Work',
    issuer: 'OpenAI',
    kind: 'Certificate',
    date: 'may 2026',
    credentialUrl: '/certificates/openai.pdf',
  },
  {
    title: 'Java Course Completion Certificate',
    issuer: 'Infosys',
    kind: 'Course',
    date: 'jun 2026',
    credentialUrl: '/certificates/infosys.pdf',
  },
  {
    title: 'Certificate of Participation: National Financial Literacy Quiz 2026 (College Round)',
    issuer: 'NISM & SEBI',
    kind: 'Participation',
    date: 'nov 2026',
    credentialUrl: '/certificates/nism.pdf',
  },
  {
    title: 'Certificate of Participation: Oscillation',
    issuer: 'Oscillation (research paper)',
    kind: 'Participation',
    date: 'dec 2026 ',
    credentialUrl: '/certificates/oscillation.pdf',
  },
];

export const SEO = {
  title: `${PROFILE.name} | Software Developer`,
  description: `Portfolio of ${PROFILE.name}, a third-year B.Tech Computer Engineering student interested in full-stack development (React, Spring Boot), AI and Data Science. Projects, skills and certifications.`,
  keywords:
    'Krishna Pawar, Krishna Nitin Pawar, software developer, full-stack, React, Spring Boot, Java, Python, AI, Data Science, B.Tech Computer Engineering, portfolio',
} as const;

// ---- Link helpers ---------------------------------------------------------

/** Anchor props: real links open in a new tab, placeholders become inert. */
export const linkProps = (url: string) =>
  isPlaceholder(url)
    ? ({
        'aria-disabled': true as const,
        title: url,
        onClick: (e: { preventDefault: () => void }) => e.preventDefault(),
      })
    : ({ href: url, target: '_blank' as const, rel: 'noopener noreferrer' });

/** Extra classes to visually mute a placeholder link. */
export const placeholderClass = (url: string): string =>
  isPlaceholder(url) ? ' opacity-50 cursor-not-allowed' : '';
