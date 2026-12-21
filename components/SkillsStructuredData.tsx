import React from 'react';
import type { Skill } from '../types';
import { PROFILE, SOCIALS, EDUCATION } from '../data/profile';

interface SkillsStructuredDataProps {
  skills: Skill[];
}

// JSON-LD describing the person. Contains no proficiency levels or years of experience.
const SkillsStructuredData: React.FC<SkillsStructuredDataProps> = ({ skills }) => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": PROFILE.name,
    "jobTitle": "Software Developer",
    "email": PROFILE.email,
    "address": { "@type": "PostalAddress", "addressLocality": "Nashik", "addressRegion": "Maharashtra", "addressCountry": "IN" },
    "alumniOf": { "@type": "CollegeOrUniversity", "name": `${EDUCATION.institution}, ${EDUCATION.university}` },
    "sameAs": [SOCIALS.linkedin],
    "knowsAbout": skills.map(skill => skill.name),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData, null, 2)
      }}
    />
  );
};

export default SkillsStructuredData;
