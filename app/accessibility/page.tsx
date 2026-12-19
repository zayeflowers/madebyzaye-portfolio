"use client";

import React from 'react';
import Link from 'next/link';
import PageHeading from '../components/PageHeading';
import PageLayout from '../components/PageLayout';
import Prose from '../components/Prose';

export default function Accessibility() {
  return (
    <PageLayout navbarKey="navbar-accessibility">
      <div className="gutter pt-[72px] pb-[40px] max-sm:pt-[34px] max-sm:pb-[24px]">
        <PageHeading
          eyebrow="Accessibility"
          title="Accessibility statement"
          redPeriod
          lede="This site should work for everyone, whether you use a keyboard, a screen reader, zoom or a phone."
        />
        <p className="micro-label mt-[24px]">Last reviewed · December 2026</p>
      </div>

      <Prose className="pb-[76px] max-sm:pb-[40px]">
        <h2>The standard</h2>
        <p>
          I aim for the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. Meeting
          WCAG 2.2 AA also covers WCAG 2.0 AA, the level the U.S. Section 508 standard
          points to.
        </p>

        <h2>What I&apos;ve done</h2>
        <ul>
          <li>
            Checked every page with automated accessibility testing (axe) against WCAG 2.2
            AA, and fixed what it found, including text contrast.
          </li>
          <li>
            Tested the site with a keyboard alone: links and controls can be reached in
            order, focus is always visible, and a &ldquo;Skip to content&rdquo; link
            appears first.
          </li>
          <li>
            Turned off slides and movement for anyone who has asked their device to reduce
            motion.
          </li>
          <li>
            Given every image alternative text: images that carry information are
            described, and decorative ones are hidden from screen readers.
          </li>
          <li>
            Published an <Link href="/resume">HTML version of my resume</Link>, so it reads
            well with assistive technology.
          </li>
        </ul>

        <h2>Known limitations</h2>
        <ul>
          <li>
            The PDF of my resume isn&apos;t yet fully tagged for screen readers. The{' '}
            <Link href="/resume">HTML resume</Link> has the same content.
          </li>
          <li>
            Some case studies show screenshots and wireframes of products as images. The
            surrounding text describes what they show, but fine detail inside them may not
            be available in text.
          </li>
          <li>
            The GEICO case study&apos;s wireframes draw some buttons in their disabled,
            grayed-out state. That low-contrast text depicts an inactive control on purpose.
          </li>
        </ul>

        <h2>Tell me if something doesn&apos;t work</h2>
        <p>
          If you run into a barrier on this site, or need anything here in another format,
          email <a href="mailto:hey@madebyzaye.com?subject=Accessibility">hey@madebyzaye.com</a>.
          Tell me the page and what happened, and I&apos;ll fix it or get you the content
          another way.
        </p>
      </Prose>
    </PageLayout>
  );
}
