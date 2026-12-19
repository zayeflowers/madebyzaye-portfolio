"use client";

import React from 'react';
import SectionHeading from './SectionHeading';
import WorkCard, { WorkCardProps } from './WorkCard';

const PROJECTS: WorkCardProps[] = [
  {
    kicker: 'Community · 2026',
    title: 'Clarion Call Baltimore',
    description: 'A community resource hub organizers keep current themselves.',
    href: '/work/clarion-call',
    imageSrc: '/clarion/home.jpg',
  },
  {
    kicker: 'Insurance · 2024',
    title: 'GEICO',
    description: 'Injury intake, redesigned around the moment people need it most.',
    href: '/projects/geico',
    imageSrc: '/geico.webp',
  },
  {
    kicker: 'Media · 2020',
    title: 'CNN',
    description: 'Election night data, legible at national scale.',
    href: '/projects/cnn',
    imageSrc: '/casestudy2.jpg',
  },
];

const BUILDS: WorkCardProps[] = [
  {
    kicker: 'Community build · 2026',
    title: 'Catalyst Social',
    description: 'Founder dinners in Baltimore and DC. Sit next to someone you should know.',
    href: 'https://www.thecatalystsocial.com',
    imageSrc: '/catalyst/home.jpg',
    imageHeight: 'short',
    external: true,
  },
];

const SelectedWork: React.FC = () => {
  return (
    <section id="work" className="band-red section">
      <SectionHeading title="Selected work" tone="light" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-[28px]">
        {PROJECTS.map((project) => (
          <WorkCard key={project.title} {...project} />
        ))}
      </div>

      <h3 className="kicker text-white mt-[48px] max-sm:mt-[32px] mb-[18px]">Also building</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-[28px]">
        {BUILDS.map((project) => (
          <WorkCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
};

export default SelectedWork;
