// About section data (derived from data/profile.ts, the single source of truth).
import { EDUCATION, CERTIFICATIONS, LEETCODE_SOLVED } from './profile';

// The template's "Experience" tab is replaced by "Certifications & Job Simulations".
// There is no professional experience to list.

export const educationData = [
  {
    degree: EDUCATION.degree,
    institution: `${EDUCATION.institution}, ${EDUCATION.university}`,
    duration: EDUCATION.duration,
    description: `${EDUCATION.year} student, CGPA ${EDUCATION.cgpa}. Working with core computer science topics such as Data Structures and Algorithms, OOP, DBMS and Operating Systems.`,
  },
];

export const certificationsData = CERTIFICATIONS;

// Plain skill chips (no percentages). Gradient is purely decorative.
export const skillHighlights = [
  { name: 'Java', color: 'from-orange-500 to-red-500' },
  { name: 'Python', color: 'from-blue-500 to-cyan-500' },
  { name: 'React', color: 'from-sky-500 to-cyan-500' },
  { name: 'Spring Boot', color: 'from-green-500 to-emerald-500' },
];

export const achievements = [
  {
    icon: '🎓',
    title: 'B.Tech Computer Engineering',
    description: `Expected ${EDUCATION.duration.replace('Expected ', '')} · CGPA ${EDUCATION.cgpa}`,
  },
  {
    icon: '💻',
    title: `${LEETCODE_SOLVED}+ LeetCode Problems`,
    description: 'Solved in Java',
  },
  {
    icon: '🏢',
    title: '2 Job Simulations',
    description: 'JPMorgan Chase & Co. and Deloitte, via Forage',
  },
  {
    icon: '📜',
    title: 'AI & Java Certificates',
    description: 'Databricks, OpenAI and Infosys',
  },
];
