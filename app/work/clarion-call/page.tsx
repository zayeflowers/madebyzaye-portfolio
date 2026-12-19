"use client";

import React from 'react';
import PageLayout from '../../components/PageLayout';
import CaseStudyHero from '../../components/CaseStudyHero';
import Figure from '../../components/Figure';
import Prose from '../../components/Prose';
import NextProject from '../../components/NextProject';
import BuiltWith, { Tool } from '../../components/BuiltWith';

const SITE_URL = 'https://www.clarioncallbaltimore.org';

const TOOLS: Tool[] = [
  {
    name: 'Sanity',
    href: 'https://www.sanity.io/',
    use: 'The content system organizers use to edit page text, resources, events and newsletters, with an editing guide written for them.',
  },
  {
    name: 'Eleventy',
    href: 'https://www.11ty.dev/',
    use: 'Builds plain, fast HTML from the Sanity content on every publish, so visitors never load the CMS.',
  },
  {
    name: 'Vercel',
    href: 'https://vercel.com/',
    use: 'Hosting, automatic rebuilds when content is published, and the serverless functions behind the forms and map.',
  },
  {
    name: 'Resend',
    href: 'https://resend.com/',
    use: 'Emails every form submission (newsletter, volunteer, organization sign-up, contact, events) to the coalition.',
  },
  {
    name: 'Leaflet & OpenStreetMap',
    href: 'https://leafletjs.com/',
    use: 'The “Find places near you” map, loaded only when someone opens it.',
  },
  {
    name: 'U.S. Census Geocoder',
    href: 'https://geocoding.geo.census.gov/',
    use: 'Turns addresses into map pins at build time, and a typed address into a location, with no keys and nothing stored.',
  },
  {
    name: 'Google Analytics',
    href: 'https://marketingplatform.google.com/about/analytics/',
    use: 'Traffic measurement for the site.',
  },
  {
    name: 'Claude Code',
    href: 'https://www.claude.com/product/claude-code',
    use: 'My AI coding partner for building the site.',
  },
];

const ROLE = [
  'Digital strategy',
  'Information architecture',
  'Content design',
  'Visual and interaction design',
  'Front-end development',
  'CMS design and editor training',
  'Migration off Wix',
  'Forms, email and hosting',
];

const CATEGORIES = [
  'Start here',
  'Money & benefits',
  'Food & basic needs',
  'Housing & shelter',
  'Legal help',
  'Youth & family',
  'Health & wellness',
  'Safety & family',
  'Older adults & disability',
  'Transportation & accessibility',
  'Jobs, training & reentry',
  'Immigration & newcomer support',
  'Black-owned businesses',
  'Small business & entrepreneurship',
  'Community & neighborhood',
];

const DECISIONS = [
  {
    title: 'Crisis numbers come first',
    description:
      'Before the search box, the Resources page gives 211, 988, the city’s emergency shelter line and 911. Someone in a hard moment shouldn’t have to search to find them.',
  },
  {
    title: 'Search the way people ask',
    description:
      'One keyword box that takes plain words or a ZIP code (“food, rent, legal, youth, 21217”), with the 15 categories as filters underneath and a live count of what’s showing.',
  },
  {
    title: 'Find places near you',
    description:
      'Type an address or use your phone’s location to see the nearest places on a map, nearest first. The lookup uses the U.S. Census geocoder, needs no keys and stores nothing.',
  },
  {
    title: 'Honest about freshness',
    description:
      'The directory says when it was last checked and asks people to confirm hours and eligibility with each provider. A resource list is only useful if people can trust it.',
  },
  {
    title: 'A printable version',
    description:
      'A Resource Finder PDF for people who share information on paper, at events or with people who don’t go online.',
  },
  {
    title: 'Nothing private goes public',
    description:
      'The full resource spreadsheet holds private contacts and internal notes. The public site and PDF are built only from the public sheet, and the internal file is kept out of the site entirely.',
  },
];

export default function ClarionCall() {
  return (
    <PageLayout navbarKey="navbar-clarion-call">
      <CaseStudyHero
        eyebrow="Case study · Nonprofit"
        title="Clarion Call Baltimore"
        summary="A community resource hub for Black Baltimore: one place for families, youth and elders to find help, and for organizers to keep it current."
        logoSrc="/clarion/logo.png"
        meta={[
          { label: 'Role', value: 'Chief Digital Officer' },
          { label: 'Timeline', value: 'Oct 2026 – present' },
          { label: 'Tools', value: TOOLS.map((tool) => tool.name).join(', ') },
          {
            label: 'Site',
            value: (
              <a href={SITE_URL} target="_blank" rel="noopener noreferrer">
                clarioncallbaltimore.org
              </a>
            ),
          },
        ]}
      />

      <section className="gutter pb-[56px] max-sm:pb-[32px]">
        <Figure
          src="/clarion/home.jpg"
          alt="The Clarion Call Baltimore homepage: the coalition's logo of three Black women with a megaphone, and the headline 'Baltimore is stronger when we are connected.'"
          width={1600}
          height={1000}
          caption="The homepage leads with the coalition’s purpose, then two actions: find resources or join the movement"
        />
      </section>

      <Prose className="pb-[48px] max-sm:pb-[28px]">
        <h2 id="overview" className="scroll-mt-[24px]">
          Overview
        </h2>
        <p>
          Clarion Call Baltimore is a community coalition rooted in Black and Pan-Afrikan
          unity. It formed in July 2026, after the violent assault of a beloved Baltimore
          elder, Baba Adé, brought neighbors together who refused to stand by in silence.
          What started as a response to one incident became an ongoing commitment: protect
          elders, strengthen families and invest in youth.
        </p>
        <p>
          Baltimore already has dedicated organizations doing that work every day. The
          problem is finding the right one at the right time. The coalition needed one
          place that gathered those efforts and made them easy to reach, and a way for the
          people running it, organizers rather than developers, to keep it up to date.
        </p>
        <p>
          As Chief Digital Officer, I designed and built the site, moved the coalition off
          Wix, and set up its digital infrastructure: hosting, forms, email and a content
          system the organizers edit themselves.
        </p>
      </Prose>

      <section className="section band-cream">
        <div className="micro-label mb-[24px]">My role</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[28px]">
          {ROLE.map((item, index) => (
            <div
              key={item}
              className="border-t border-[color:var(--hair-strong)] py-[18px] max-sm:py-[14px] flex items-baseline gap-4"
            >
              <span className="mono text-[11px] text-[color:var(--ink-42)]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="body-copy">{item}</span>
            </div>
          ))}
        </div>
      </section>

      <BuiltWith tools={TOOLS} band="paper" />

      <Prose className="pt-[56px] pb-[40px] max-sm:pt-[32px] max-sm:pb-[24px]">
        <h2>A directory people can actually use</h2>
        <p>
          The heart of the site is the Resources page: 173 local, Maryland and national
          resources across 15 categories, from food and housing to legal help, reentry and
          immigration support. The categories follow what people are trying to do, not how
          agencies describe themselves.
        </p>
      </Prose>

      <section className="gutter pb-[40px] max-sm:pb-[24px]">
        <Figure
          src="/clarion/resources.jpg"
          alt="The Resources page: crisis phone numbers in a green banner, a keyword search box, and 15 category filters with a count beside each"
          width={1600}
          height={1000}
          caption="Crisis numbers first, then one search box and 15 categories, each with a count"
        />
      </section>

      <section className="gutter pb-[56px] max-sm:pb-[32px]">
        <div className="measure mx-auto">
          <div className="micro-label mb-[14px]">The 15 categories</div>
          <p className="body-copy-sm">{CATEGORIES.join(' · ')}</p>
        </div>
      </section>

      <section className="section band-cream">
        <div className="micro-label mb-[24px]">Design decisions</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[28px]">
          {DECISIONS.map((item, index) => (
            <div
              key={item.title}
              className="border-t border-[color:var(--hair-strong)] py-[26px] max-sm:py-[20px]"
            >
              <span className="mono text-[11px] text-[color:var(--ink-42)]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="display t-xs mt-[12px]">{item.title}</h3>
              <p className="body-copy-sm mt-[10px]">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <Prose className="pt-[56px] pb-[40px] max-sm:pt-[32px] max-sm:pb-[24px]">
        <h2>A shared community calendar</h2>
        <p>
          The Events page gathers workshops, support groups, youth programs and
          gatherings from organizations in the network, with a month and list view, a
          topic filter and a free-events-only option. Organizations can submit their own
          events, so the calendar grows with the coalition instead of depending on one
          person. Each submission arrives as an unpublished draft for an editor to review,
          and the submitter&apos;s contact details go only to the team, never onto the public
          page.
        </p>
      </Prose>

      <section className="gutter pb-[56px] max-sm:pb-[32px]">
        <Figure
          src="/clarion/events.jpg"
          alt="The Community Events page: a topic filter, a free events only checkbox, month and list toggles, and a December 2026 calendar"
          width={1600}
          height={1000}
          caption="Month or list, filtered by topic or by free events"
        />
      </section>

      <Prose className="pb-[48px] max-sm:pb-[28px]">
        <h2>Designing for the people who maintain it</h2>
        <p>
          A resource directory goes stale the moment its builder stops updating it. So
          the most important user of this site, after the people looking for help, is the
          organizer who keeps it current.
        </p>
        <p>
          I moved page text and the whole directory into Sanity, a content system the
          organizers edit in plain forms. When they publish, the site rebuilds itself and
          the change is live in under a minute. I wrote an editing guide for them, kept the
          number of editable fields to what actually appears on the page, and locked the
          parts that could break things, like navigation and form wiring.
        </p>
        <p>
          The site itself is plain HTML generated at build time. Visitors’ browsers never
          talk to the content system, and old Wix links
          redirect to the new pages so nothing shared before the move breaks.
        </p>
        <p>
          Four forms (newsletter, organization sign-up, volunteer and contact) send
          straight to the coalition’s inbox, and replies go back to the person who wrote
          in.
        </p>

        <h2>Where it stands</h2>
        <p>
          The site is live at clarioncallbaltimore.org with 173 resources in 15
          categories, a community calendar, a resource map and a printable guide, all
          maintained by the coalition’s own organizers.
        </p>
        <p>
          This is the kind of work I want to keep doing: technology that connects people
          to the help that already exists around them, built so the community can own it.
        </p>
      </Prose>

      <section className="gutter pt-[56px] pb-[76px] max-sm:pt-[32px] max-sm:pb-[40px]">
        <div className="measure mx-auto flex gap-3 max-sm:gap-[10px] max-sm:flex-col">
          <a
            className="pill pill--dark"
            href={SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit the site
          </a>
          <a
            className="pill pill--ghost"
            href={`${SITE_URL}/resources`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Browse the resources
          </a>
        </div>
      </section>

      <NextProject title="CNN Election Center" href="/projects/cnn" />
    </PageLayout>
  );
}
