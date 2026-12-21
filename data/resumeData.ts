import { PROFILE, SOCIALS, EDUCATION, ABOUT_TEXT, CERTIFICATIONS, isPlaceholder } from './profile';
import { SKILLS, PROJECTS } from '../constants';

const stripProtocol = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

// Data for the in-app printable resume page (#/resume). The downloadable PDF
// resume lives at public/Krishna_Pawar.pdf.
export const RESUME_DATA = {
  name: PROFILE.name,
  title: PROFILE.title,
  location: PROFILE.location,
  contact: {
    email: PROFILE.email,
    phone: PROFILE.phone,
    linkedin: stripProtocol(SOCIALS.linkedin),
    github: isPlaceholder(SOCIALS.github) ? '' : stripProtocol(SOCIALS.github),
  },
  summary: ABOUT_TEXT.split('\n\n')[0],
  // Job simulations and certificates (not work experience).
  certifications: CERTIFICATIONS.map((c) => ({
    title: c.title,
    issuer: c.issuer,
    date: c.date,
    focus: c.focus,
    kind: c.kind,
  })),
  projects: PROJECTS.map((p) => ({
    title: p.title,
    status: p.status,
    description: p.description,
    techStack: p.techStack,
  })),
  education: [
    {
      institution: EDUCATION.institution,
      location: `${EDUCATION.university}, ${EDUCATION.city}`,
      degree: EDUCATION.degree,
      duration: EDUCATION.duration,
      details: `CGPA: ${EDUCATION.cgpa}`,
    },
  ],
  skills: {
    Languages: SKILLS.filter((s) => s.category === 'Languages').map((s) => s.name),
    'Web & Backend': SKILLS.filter((s) => s.category === 'Web & Backend').map((s) => s.name),
    'AI & Data': ['Python', ...SKILLS.filter((s) => s.category === 'AI & Data').map((s) => s.name)],
    'Core CS': SKILLS.filter((s) => s.category === 'Core CS').map((s) => s.name),
    'Soft Skills': SKILLS.filter((s) => s.category === 'Soft Skills').map((s) => s.name),
    'Spoken Languages': PROFILE.spokenLanguages.split(', '),
  } as Record<string, string[]>,
};
