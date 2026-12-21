// Portfolio Knowledge Base - fallback responses when the AI is unavailable.
// Built from data/profile.ts and constants.tsx so it always matches the site.
import { PROFILE, SOCIALS, EDUCATION, CERTIFICATIONS, LEETCODE_SOLVED, isPlaceholder } from '../data/profile';
import { SKILLS, PROJECTS } from '../constants';

export interface KnowledgeItem {
  keywords: string[];
  response: string;
  category: 'skills' | 'projects' | 'certifications' | 'contact' | 'education' | 'general';
}

const skillsByCategory = (cat: string) => SKILLS.filter((s) => s.category === cat).map((s) => s.name).join(', ');

const socialLines = [
  `• LinkedIn: ${SOCIALS.linkedin}`,
  !isPlaceholder(SOCIALS.github) ? `• GitHub: ${SOCIALS.github}` : '',
].filter(Boolean).join('\n');

export const PORTFOLIO_KNOWLEDGE: KnowledgeItem[] = [
  {
    keywords: ['skills', 'technologies', 'tech stack', 'programming', 'languages', 'frameworks'],
    response: `🚀 ${PROFILE.firstName}'s Technical Skills:

**Languages:** ${skillsByCategory('Languages')}

**Web & Backend:** ${skillsByCategory('Web & Backend')}

**AI & Data:** Python, ${skillsByCategory('AI & Data')}

**Core CS:** ${skillsByCategory('Core CS')}

He has also solved ${LEETCODE_SOLVED}+ LeetCode problems in Java. 💻`,
    category: 'skills',
  },
  {
    keywords: ['projects', 'portfolio', 'applications', 'built', 'developed', 'attendanceiq', 'myblog', 'matcher'],
    response: `🎯 ${PROFILE.firstName}'s Projects:

${PROJECTS.map((p, i) => `**${i + 1}. ${p.title}**${p.status ? ` (${p.status})` : ''} - ${p.description}`).join('\n')}`,
    category: 'projects',
  },
  {
    keywords: ['certification', 'certifications', 'certificate', 'certificates', 'simulation', 'forage', 'experience', 'job', 'intern'],
    response: `📜 Certifications & Job Simulations:

${CERTIFICATIONS.map((c) => `• ${c.title}, ${c.issuer}${c.date.startsWith('[') ? '' : `, ${c.date}`}`).join('\n')}

Note: ${PROFILE.firstName} is a student and does not have professional work experience. The job simulations are Forage learning programs, not jobs or internships.`,
    category: 'certifications',
  },
  {
    keywords: ['contact', 'email', 'phone', 'reach', 'hire', 'connect', 'linkedin', 'github'],
    response: `📧 Get in Touch with ${PROFILE.firstName}:

**Email:** ${PROFILE.email}
**Phone:** ${PROFILE.phone}
**Location:** ${PROFILE.location}

**Links:**
${socialLines}`,
    category: 'contact',
  },
  {
    keywords: ['education', 'degree', 'college', 'university', 'study', 'student', 'btech', 'cgpa'],
    response: `🎓 ${PROFILE.firstName}'s Education:

**${EDUCATION.degree}**
${EDUCATION.institution}, ${EDUCATION.university}
${EDUCATION.duration} · CGPA ${EDUCATION.cgpa}`,
    category: 'education',
  },
  {
    keywords: ['about', 'who', 'krishna', 'developer', 'background', 'story', 'goal'],
    response: `👋 About ${PROFILE.name}:

He is a third-year Computer Engineering student interested in Software Development, AI and Data Science, with hands-on work in Python, Java, React and Spring Boot.

**Goal:** ${PROFILE.goal}.`,
    category: 'general',
  },
  {
    keywords: ['hello', 'hi', 'hey', 'start', 'help'],
    response: `👋 Hello! I'm ${PROFILE.firstName}'s portfolio assistant. I can help you learn about:

🚀 **Technical Skills**
🎯 **Projects**
📜 **Certifications & Job Simulations**
🎓 **Education**
📧 **Contact Info**

What would you like to know about ${PROFILE.firstName}? 😊`,
    category: 'general',
  },
];

export function findBestMatch(query: string): string {
  const queryLower = query.toLowerCase();
  const matches = PORTFOLIO_KNOWLEDGE.filter((item) =>
    item.keywords.some((keyword) => queryLower.includes(keyword))
  );
  if (matches.length > 0) return matches[0].response;

  return `I'd be happy to help you learn about ${PROFILE.firstName}! You can ask me about:

• His technical skills
• His projects
• Certifications and job simulations
• Education
• How to contact him

What would you like to know more about? 🤔`;
}
