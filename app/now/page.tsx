"use client";

import React from 'react';
import Link from 'next/link';
import PageHeading from '../components/PageHeading';
import PageLayout from '../components/PageLayout';

interface NowBlock {
  label: string;
  items: React.ReactNode[];
}

const BLOCKS: NowBlock[] = [
  {
    label: 'Building',
    items: [
      <>
        <Link href="/work/catalyst-social">
          <strong>Catalyst Social</strong>
        </Link>
        : getting ready for the first founder dinners on January 13 and 27 in
        Baltimore and DC. The waitlist is open, and text-message invites are built and
        waiting on carrier approval
      </>,
      <>
        <Link href="/work/clarion-call">
          <strong>Clarion Call Baltimore</strong>
        </Link>
        : keeping the community resource directory and events calendar current with
        the coalition&apos;s organizers
      </>,
      <>
        <Link href="/work/before-us">
          <strong>Before Us</strong>
        </Link>{' '}
        is live on the App Store; now watching how people actually use it
      </>,
      <>
        Refocusing <Link href="/">madebyzaye.com</Link> on civic, community and
        AI work
      </>,
    ],
  },
  {
    label: 'Looking for',
    items: [
      <>
        Civic, public-interest and mission-driven product design roles.{' '}
        <Link href="/contact">Get in touch</Link>
      </>,
    ],
  },
  {
    label: 'Exploring',
    items: [
      <>
        Deeper prototyping with{' '}
        <a href="https://www.cursor.com" target="_blank" rel="noopener noreferrer">
          Cursor
        </a>{' '}
        and Claude Code
      </>,
      <>Sketching early concepts for a mental wellness companion</>,
    ],
  },
  {
    label: 'Learning',
    items: [
      <>React Native best practices for iOS deployment</>,
      <>Advanced Firebase functions for mobile authentication</>,
      <>Generative workflows for visual storytelling in UX comics</>,
    ],
  },
  {
    label: 'Next up',
    items: [
      <>
        A minimalist UX comic collection for{' '}
        <a href="https://uxstrip.com" target="_blank" rel="noopener noreferrer">
          UXStrip.com
        </a>
      </>,
      <>Expanding this site with a writing section</>,
      <>An accessibility pass on this site, and an accessible HTML version of my resume</>,
    ],
  },
];

export default function NowPage() {
  return (
    <PageLayout navbarKey="navbar-now">
      <div className="gutter pt-[72px] pb-[48px] max-sm:pt-[34px] max-sm:pb-[28px]">
        <PageHeading
          eyebrow="Now"
          title="What I'm working on"
          redPeriod
          lede="A living update of what I'm building, exploring, and learning."
        />
        <p className="micro-label mt-[24px]">Last updated · December 2026</p>
      </div>

      <section className="gutter pb-[76px] max-sm:pb-[40px]">
        {BLOCKS.map((block) => (
          <div
            key={block.label}
            className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-x-[24px] gap-y-[12px] border-t border-[color:var(--hair-strong)] py-[30px] max-sm:py-[22px] last:border-b last:border-[color:var(--hair-strong)]"
          >
            <h2 className="display t-xs">{block.label}</h2>

            <ul className="rich-text flex flex-col gap-[12px]">
              {block.items.map((item, index) => (
                <li key={index} className="flex gap-3 text-[17px] max-sm:text-[15px] leading-[1.6] text-[color:var(--ink-70)]">
                  <span className="text-[color:var(--red)] shrink-0" aria-hidden="true">
                    ✳
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </PageLayout>
  );
}
