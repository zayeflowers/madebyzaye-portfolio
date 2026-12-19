"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import PageHeading from '../components/PageHeading';
import PageLayout from '../components/PageLayout';
import SectionHeading from '../components/SectionHeading';
import ExperienceList from '../components/ExperienceList';
import BlackBar from '../components/BlackBar';

interface Engagement {
  company: string;
  logo: string;
  kicker: string;
  description: string;
  href: string;
  linkLabel: string;
  external?: boolean;
  /** Square icon rather than a wordmark — pair it with the name so the row is legible. */
  markOnly?: boolean;
}

// Featured work, in the same order as the homepage.
const ENGAGEMENTS: Engagement[] = [
  {
    company: 'Catalyst Social',
    logo: '/catalyst/logo.png',
    kicker: 'Startup · 2026',
    description:
      'Small founder dinners in Baltimore and DC. I designed and built the site with Claude Code on Vercel: the seating-chart story, a Tally application flow with automatic acknowledgments, and text-message invites now in testing.',
    href: '/work/catalyst-social',
    linkLabel: 'View case study',
  },
  {
    company: 'Clarion Call Baltimore',
    logo: '/clarion/wordmark.png',
    kicker: 'Nonprofit · 2026',
    description:
      'Chief Digital Officer for a Baltimore community coalition rooted in Black and Pan-Afrikan unity. I designed and built its resource hub: 173 resources in 15 categories with search and a map, a shared events calendar, and a content system the organizers keep current themselves.',
    href: '/work/clarion-call',
    linkLabel: 'View case study',
  },
  {
    company: 'Before Us',
    logo: '/beforeus/app-icon.svg',
    kicker: 'Product · 2026',
    description:
      'My own product: a daily-quote app of Black American and Black Diaspora voices, credited and contextualized. I own the design and the build: brand, interface, and the React Native app, now shipped on the App Store.',
    href: '/work/before-us',
    linkLabel: 'View case study',
    markOnly: true,
  },
  {
    company: 'GEICO',
    logo: '/geico.svg',
    kicker: 'Insurance · 2024–2026',
    description:
      'A legally complex form for people in a hard moment. I led UX for digital Injury Intake: plain language for unfamiliar legal terms, asking only what applies, and state-specific no-fault forms in five states. Completion rose from 25.8% to 30.2%.',
    href: '/projects/geico',
    linkLabel: 'View case study',
  },
  {
    company: 'CNN',
    logo: '/cnn.svg',
    kicker: 'Media · 2019–2021',
    description:
      "Led design ops and delivery for CNN's Politics and 2020 Election platforms, managing cross-functional workflows and driving accessibility-focused design. Collaborated with a team of six designers using a component-based system, helping CNN become the #1 most visible publisher on desktop and mobile.",
    href: '/projects/cnn',
    linkLabel: 'View case study',
  },
];

interface MoreItem {
  company: string;
  kicker: string;
  description: string;
  href: string;
  linkLabel: string;
}

// Earlier work: text rows, no logos, so the featured work leads.
const MORE_WORK: MoreItem[] = [
  {
    company: 'U.S. Bank · Publicis Sapient',
    kicker: 'Financial services · 2021–2023',
    description:
      'Small-business digital banking concepts, from journeys and interaction models to tested prototypes. Also delivered experience strategy for Goldman Sachs, Wells Fargo and Comcast.',
    href: '/projects/us-bank',
    linkLabel: 'View case study',
  },
  {
    company: 'IHG',
    kicker: 'Hospitality · 2018–2019',
    description:
      'Price transparency on the booking page: showing the nightly rate, taxes and fees up front lifted booking conversion 6%.',
    href: '/projects/ihg',
    linkLabel: 'View case study',
  },
  {
    company: 'Thinkful',
    kicker: 'Mentorship · 2019–2023',
    description:
      'Mentored 25+ aspiring product designers through portfolio reviews, mock interviews and job search prep.',
    href: '/interview',
    linkLabel: 'Read the interview',
  },
];

export default function Work() {
  return (
    <PageLayout navbarKey="navbar-work">
      <div className="gutter pt-[72px] pb-[48px] max-sm:pt-[34px] max-sm:pb-[28px]">
        <PageHeading
          eyebrow="Work"
          title="Twelve years of shipped work"
          redPeriod
          lede="Products that help people make sense of public information, get to the help they need and find each other: election coverage, community resource directories, legally complex forms and AI tools with a human in the loop."
        />
      </div>

      <BlackBar />

      <section className="section band-cream">
        <SectionHeading title="Featured" />

        <div className="flex flex-col">
          {ENGAGEMENTS.map((item) => (
            <article
              key={item.company}
              className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-x-[56px] gap-y-[22px] items-start border-t border-[color:var(--hair-strong)] last:border-b py-[40px] max-sm:py-[26px]"
            >
              {/* A wordmark names the company on its own; a symbol needs the
                  name beside it, so only markOnly entries carry one. */}
              {item.markOnly ? (
                <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-[16px]">
                  <Image
                    src={item.logo}
                    alt=""
                    width={152}
                    height={152}
                    className="h-[76px] w-[76px] max-sm:h-[60px] max-sm:w-[60px] rounded-[17px] shrink-0"
                  />
                  <span className="display t-xs">{item.company}</span>
                </div>
              ) : (
                <Image
                  src={item.logo}
                  alt={item.company}
                  width={400}
                  height={120}
                  className="w-auto h-auto max-h-[58px] max-sm:max-h-[40px] max-w-full object-contain object-left"
                />
              )}

              <div>
                <span className="kicker text-[color:var(--ink-40)]">{item.kicker}</span>

                <p className="body-copy-sm mt-[14px] max-w-[64ch]">{item.description}</p>

                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-red mt-[20px]"
                  >
                    {item.linkLabel}
                    <span aria-hidden="true">→</span>
                  </a>
                ) : (
                  <Link href={item.href} className="link-red mt-[20px]">
                    {item.linkLabel}
                    <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="more-work">
        <h2 id="more-work" className="display t-md mb-[38px] max-sm:mb-[20px]">
          More work
        </h2>

        <ul className="flex flex-col">
          {MORE_WORK.map((item) => (
            <li
              key={item.company}
              className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-x-[56px] gap-y-[10px] items-baseline border-t border-[color:var(--hair-strong)] last:border-b py-[28px] max-sm:py-[20px]"
            >
              <div>
                <h3 className="text-[19px] font-semibold leading-[1.3]">{item.company}</h3>
                <span className="kicker text-[color:var(--ink-40)] block mt-[6px]">{item.kicker}</span>
              </div>
              <div>
                <p className="body-copy-sm max-w-[64ch]">{item.description}</p>
                <Link href={item.href} className="link-red mt-[14px]">
                  {item.linkLabel}
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <ExperienceList meta="Roles" />
    </PageLayout>
  );
}
