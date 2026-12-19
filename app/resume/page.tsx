"use client";

import React from 'react';
import Link from 'next/link';
import PageHeading from '../components/PageHeading';
import PageLayout from '../components/PageLayout';

/*
 * The HTML version of public/zaye-flowers-resume.pdf. Keep the two in step:
 * when the PDF changes, update this content to match.
 */

const PDF_URL = '/zaye-flowers-resume.pdf';

const PROFILE =
  'Product design leader with 12+ years shaping digital products across insurance, financial services, media, and hospitality. Has managed designers, mentored 25+ more, and partnered with product and engineering leaders on regulated, high-stakes workflows and 0-to-1 consumer launches. Still builds: designed, built, and submitted a consumer app, Before Us, to the App Store, shipping its production code with AI coding tools, so leads AI-era design work from hands-on practice.';

interface Role {
  title: string;
  company: string;
  location: string;
  dates: string;
  points: string[];
}

const EXPERIENCE: Role[] = [
  {
    title: 'Founder, Product Designer & Builder',
    company: 'FEZ Media',
    location: 'Baltimore, MD',
    dates: 'Sep 2026 – Present',
    points: [
      'Run an independent product design and technology practice delivering UX strategy, product design, and working prototypes for small businesses and early-stage founders.',
      'Lead innovation-lab cohorts and workshops that teach founders practical, AI-assisted ways to plan and build products.',
      'Designed and built Before Us, a consumer app, end to end (product strategy, UX, and front-end) and submitted it to the App Store, shipping the production code with AI coding tools like Cursor and Claude.',
    ],
  },
  {
    title: 'Product Design Lead',
    company: 'GEICO',
    location: 'Chevy Chase, MD',
    dates: 'Jan 2024 – Aug 2026',
    points: [
      'Led experience direction for AI-assisted subrogation used by claims adjusters nationwide, defining human-review controls, explainable AI outputs, evidence visibility, and payment breakdowns in a regulated environment.',
      'Directed design of AI-generated outbound demand responses, projected to cut manual drafting time 30–50%.',
      'Partnered with engineering and product leadership to set trust, transparency, and review standards for AI-generated content.',
      'Led UX for digital Injury Intake, using usability research and behavioral data to prioritize friction and redesign guided reporting for injuries, lost wages, and care providers.',
      'Drove no-fault intake expansion across five states and shaped a read-only claims experience for multiple adjuster groups.',
    ],
  },
  {
    title: 'Senior Designer',
    company: 'Publicis Sapient',
    location: 'Atlanta, GA',
    dates: 'Sep 2021 – Sep 2023',
    points: [
      'Managed a team of 3 designers across financial-services engagements, setting direction, running critique, and growing their craft.',
      'Led UX for U.S. Bank small-business digital banking concepts, from journeys and interaction models to prototypes validated with 8 participants across 3 customer segments.',
      'Delivered experience strategy and design for Goldman Sachs, Wells Fargo, and Comcast with product, engineering, and business stakeholders.',
    ],
  },
  {
    title: 'Product Design Mentor',
    company: 'Thinkful / Chegg',
    location: 'Remote',
    dates: 'Nov 2019 – Apr 2023',
    points: [
      'Mentored 25+ emerging product designers in UX process, critique, portfolio storytelling, and interview preparation.',
    ],
  },
  {
    title: 'Senior Product Designer, Politics',
    company: 'CNN',
    location: 'Atlanta, GA',
    dates: 'Dec 2019 – Jan 2021',
    points: [
      'Co-led design and launch of My Election, a 0-to-1 personalized election product spanning registration, onboarding, race-following, and dashboard; 148K+ registrations in the 2020 cycle.',
      'My Election users averaged 13.2 visits during election week vs. 3.0 site-wide, and the product continued into later election cycles.',
      'Worked with editorial, engineering, and product to make fast-changing election data clear under high-visibility deadlines.',
    ],
  },
  {
    title: 'Senior UX Designer',
    company: 'InterContinental Hotels Group (IHG)',
    location: 'Atlanta, GA',
    dates: 'Apr 2018 – Sep 2019',
    points: [
      'Led UX and visual design across 3 IHG brand websites reaching 100M+ visitors, guided by A/B testing, analytics, and customer research.',
      'Partnered with data science, engineering, and marketing to turn experiments into product changes, contributing to a 25% revenue increase.',
      'Selected to present UX best practices at General Assembly.',
    ],
  },
  {
    title: 'Senior UX/UI Designer',
    company: 'ADP',
    location: 'Atlanta, GA',
    dates: 'Mar 2017 – Nov 2017',
    points: [
      'Designed desktop and iOS workforce-analytics experiences, simplifying data-rich enterprise workflows for stakeholders and end users.',
    ],
  },
];

const SKILLS = [
  {
    group: 'Leadership',
    items: [
      'Design leadership',
      'Team management',
      'Mentorship (25+ designers)',
      'Executive communication',
      'Cross-functional partnership',
    ],
  },
  {
    group: 'Strategy',
    items: [
      'Experience strategy & vision',
      'Product discovery',
      '0-to-1 products',
      'Regulated workflows',
    ],
  },
  {
    group: 'Design & Research',
    items: [
      'Interaction design',
      'Prototyping',
      'Usability testing',
      'A/B testing & analytics',
      'Accessibility (WCAG 2.2)',
    ],
  },
  {
    group: 'Build & AI',
    items: ['AI experience design', 'React / Next.js', 'Cursor & Claude', 'Figma'],
  },
];

const EDUCATION = [
  'The Art Institute of Fort Lauderdale — Coursework, Web Design',
  'Career Essentials in Generative AI — Microsoft & LinkedIn (2024)',
  'How to Design for Accessibility, WCAG 2.2 — Udemy (2024)',
  'Advanced Figma UI/UX Design — Udemy (2024)',
];

export default function Resume() {
  return (
    <PageLayout navbarKey="navbar-resume">
      <div className="gutter pt-[72px] pb-[48px] max-sm:pt-[34px] max-sm:pb-[28px]">
        <PageHeading
          eyebrow="Resume"
          title="Zaye Flowers"
          lede="Product design leader · Baltimore / DC"
          actions={
            <>
              <a className="pill pill--dark" href={PDF_URL} target="_blank" rel="noopener noreferrer">
                Download PDF
              </a>
              <a className="pill pill--ghost" href="mailto:hey@madebyzaye.com">
                hey@madebyzaye.com
              </a>
              <a
                className="pill pill--ghost"
                href="https://www.linkedin.com/in/zayeflowers/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </>
          }
        />
      </div>

      <div className="gutter pb-[76px] max-sm:pb-[40px]">
        <div className="measure">
          <section aria-labelledby="profile" className="border-t border-[color:var(--hair-strong)] pt-[30px] pb-[40px]">
            <h2 id="profile" className="display t-xs">
              Profile
            </h2>
            <p className="body-copy mt-[16px]">{PROFILE}</p>
          </section>

          <section aria-labelledby="experience" className="border-t border-[color:var(--hair-strong)] pt-[30px] pb-[16px]">
            <h2 id="experience" className="display t-xs">
              Experience
            </h2>

            {EXPERIENCE.map((role) => (
              <article key={`${role.company}-${role.dates}`} className="mt-[30px] mb-[18px]">
                <h3 className="text-[19px] font-semibold leading-[1.3]">{role.title}</h3>
                <p className="body-copy-sm mt-[4px]">
                  {role.company}, {role.location} · {role.dates}
                </p>
                <ul className="list-disc pl-[22px] mt-[12px] flex flex-col gap-[8px]">
                  {role.points.map((point) => (
                    <li key={point} className="body-copy-sm">
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </section>

          <section aria-labelledby="skills" className="border-t border-[color:var(--hair-strong)] pt-[30px] pb-[40px]">
            <h2 id="skills" className="display t-xs">
              Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[28px] gap-y-[24px] mt-[20px]">
              {SKILLS.map((group) => (
                <div key={group.group}>
                  <h3 className="text-[15px] font-semibold">{group.group}</h3>
                  <ul className="mt-[8px] flex flex-col gap-[4px]">
                    {group.items.map((item) => (
                      <li key={item} className="body-copy-sm">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="education" className="border-t border-b border-[color:var(--hair-strong)] pt-[30px] pb-[40px]">
            <h2 id="education" className="display t-xs">
              Education & certifications
            </h2>
            <ul className="mt-[16px] flex flex-col gap-[6px]">
              {EDUCATION.map((item) => (
                <li key={item} className="body-copy-sm">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <p className="body-copy-sm mt-[28px]">
            This page is the accessible version of my resume.{' '}
            <a href={PDF_URL} target="_blank" rel="noopener noreferrer" className="underline">
              The PDF
            </a>{' '}
            has the same content. More about how this site handles accessibility is in the{' '}
            <Link href="/accessibility" className="underline">
              accessibility statement
            </Link>
            .
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
