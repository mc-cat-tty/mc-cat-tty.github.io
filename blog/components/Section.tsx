import React from 'react';

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ title, children }) => (
  <section className="mb-16">
    <h2 className="font-sans text-2xl font-bold text-ink mb-4">{title}</h2>
    {children}
  </section>
);

export default Section;
