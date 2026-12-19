"use client";

import React from 'react';
import Link from 'next/link';
import PageHeading from '../components/PageHeading';
import PageLayout from '../components/PageLayout';
import WhatIDo from '../components/WhatIDo';
import ExperienceList from '../components/ExperienceList';
import SectionHeading from '../components/SectionHeading';

const DETAILS = [
  { label: 'Location', value: 'Laurel, Maryland, between Baltimore and DC' },
  { label: 'Interests', value: 'AI, music production, photography, travel' },
  { label: 'Currently building', value: 'Catalyst Social, Clarion Call Baltimore, Before Us' },
  { label: 'Favorite tools', value: 'Figma, Cursor, Claude, Midjourney, Notion' },
];

const EXPERTISE = [
  {
    heading: 'Design',
    items: ['UI/UX Design', 'Product Design', 'Accessibility (WCAG 2.2)', 'Brand Identity', 'Design Systems'],
  },
  {
    heading: 'Technology',
    items: ['AI Engineering', 'Front-end Development', 'Mobile App Development', 'Prototyping'],
  },
];

export default function About() {
  return (
    <PageLayout navbarKey="navbar-about">
      <div className="gutter pt-[72px] pb-[48px] max-sm:pt-[34px] max-sm:pb-[28px]">
        <PageHeading
          eyebrow="About"
          title="Create what I wish existed"
          redPeriod
          lede="I'm Zaye Flowers, a product design leader and creative technologist in the Baltimore and DC area. I design and build technology that connects people to information, institutions and each other."
          actions={
            <>
              <Link className="pill pill--dark" href="/contact">
                Get in touch
              </Link>
              <Link className="pill pill--ghost" href="/work">
                See the work
              </Link>
              <a
                className="pill pill--ghost"
                href="/zaye-flowers-resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Resume
              </a>
            </>
          }
        />
      </div>

      {/* Bio + portrait */}
      <section className="gutter pb-[64px] max-sm:pb-[32px] grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-[48px] lg:gap-[64px] items-start">
        <div className="prose-zaye measure">
          <p>
            My work in design and technology has been driven by a simple philosophy:
            create what I wish existed. Over twelve years I&apos;ve designed products at
            CNN, GEICO, IHG and Publicis Sapient, from election coverage during the 2020
            presidential race to injury claims for people in a hard moment.
          </p>
          <p>
            Today I&apos;m focused on work closer to home:
          </p>
          <ul>
            <li>
              <Link href="/work/catalyst-social">
                <strong>Catalyst Social</strong>
              </Link>
              , small dinners that seat founders and operators in Baltimore and DC next to
              people they should know. I&apos;m the product designer, and I built the site and the
              system that runs the dinners.
            </li>
            <li>
              <Link href="/work/clarion-call">
                <strong>Clarion Call Baltimore</strong>
              </Link>
              , a community coalition where I&apos;m Chief Digital Officer. I built its
              resource hub, which connects families, youth and elders with 173 local
              resources.
            </li>
            <li>
              <strong>FEZ Media</strong>, my product design and technology practice for
              small businesses and early-stage founders.
            </li>
            <li>
              <Link href="/work/before-us">
                <strong>Before Us</strong>
              </Link>
              , my App Store app that keeps Black American and Black Diaspora voices in
              daily view.
            </li>
          </ul>
          <p>
            Outside of work, I make <strong>UX Strip</strong>, a comic series about the
            absurd side of product work, and I&apos;m a huge R&amp;B fan with a side
            project brewing around music and storytelling.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[28px] gap-y-0 mt-[46px]">
            {EXPERTISE.map((group) => (
              <div
                key={group.heading}
                className="border-t border-[color:var(--hair-strong)] pt-[20px] pb-[10px]"
              >
                <div className="fact-k">{group.heading}</div>
                <ul className="mt-[14px] gap-[6px] pl-0 list-none">
                  {group.items.map((item) => (
                    <li key={item} className="text-[15px] leading-[1.6]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div>
          <dl>
            {DETAILS.map((detail) => (
              <div
                key={detail.label}
                className="border-t border-[color:var(--hair)] py-[16px] last:border-b last:border-[color:var(--hair)]"
              >
                <dt className="fact-k">{detail.label}</dt>
                <dd className="mt-[10px] text-[15px] leading-[1.5]">{detail.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <WhatIDo />

      <ExperienceList meta="Career" />

      <section className="band-black section">
        <SectionHeading title="Now" meta="What I'm up to" tone="light" />
        <p className="body-copy measure text-[color:var(--paper-70)]">
          Getting ready for the first Catalyst Social dinners on January 13 and 27,
          keeping Clarion Call Baltimore&apos;s resource directory current, and
          listening to what people do with Before Us now that it&apos;s on the App Store.
        </p>
        <Link href="/now" className="link-red link-red--light mt-[30px]">
          Read the now page
          <span aria-hidden="true">→</span>
        </Link>
      </section>
    </PageLayout>
  );
}
