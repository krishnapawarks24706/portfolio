
import React from 'react';

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, title, children }) => {
  return (
    <section id={id} className="py-16 sm:py-20">
      <h2 className="text-3xl sm:text-4xl font-bold text-center text-[rgb(var(--text-strong))] mb-10 sm:mb-12">
        {title}
      </h2>
      {children}
    </section>
  );
};

export default Section;