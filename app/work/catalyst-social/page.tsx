"use client";

import React from 'react';
import PageLayout from '../../components/PageLayout';
import CaseStudyHero from '../../components/CaseStudyHero';
import Figure from '../../components/Figure';
import Prose from '../../components/Prose';
import NextProject from '../../components/NextProject';
import BuiltWith, { Tool } from '../../components/BuiltWith';

const SITE_URL = 'https://www.thecatalystsocial.com';

const TOOLS: Tool[] = [
  {
    name: 'Next.js & TypeScript',
    href: 'https://nextjs.org/',
    use: 'The public site, the member RSVP pages and the founders’ admin app, in one codebase.',
  },
  {
    name: 'Tailwind CSS',
    href: 'https://tailwindcss.com/',
    use: 'The design tokens (colors, type, spacing) and every layout, with a living brand reference page.',
  },
  {
    name: 'Vercel',
    href: 'https://vercel.com/',
    use: 'Hosting, preview deploys, analytics and the daily job that sends reminders and venue details.',
  },
  {
    name: 'Tally',
    href: 'https://tally.so/',
    use: 'The waitlist application. A webhook turns each submission into a member record.',
  },
  {
    name: 'Neon Postgres & Drizzle',
    href: 'https://neon.tech/',
    use: 'The database of members, dinners, invites and every message sent.',
  },
  {
    name: 'Twilio',
    href: 'https://www.twilio.com/',
    use: 'Text invites, YES/NO replies, reminders and STOP handling, held in dry-run mode until carrier approval.',
  },
  {
    name: 'Resend',
    href: 'https://resend.com/',
    use: 'Application acknowledgments and email RSVPs for members who haven’t opted into texts.',
  },
  {
    name: 'Vitest, Playwright & axe',
    href: 'https://playwright.dev/',
    use: 'Unit, component and end-to-end tests, plus automated accessibility and keyboard checks.',
  },
  {
    name: 'Claude Code',
    href: 'https://www.claude.com/product/claude-code',
    use: 'My AI coding partner for building the site and the messaging system.',
  },
];

const ROLE = [
  'Brand and visual direction',
  'Product and service design',
  'Content design and voice',
  'Homepage concepts and prototyping',
  'Front-end and back-end build',
  'Messaging and consent design',
  'Admin tools for the founders',
  'Accessibility testing',
];

const CONCEPTS = [
  { option: 'A', line: 'Pull up a chair.' },
  { option: 'B', line: 'Meet your next move.' },
  { option: 'C', line: 'Your seat is reserved.' },
  { option: 'D', line: 'Six seats. So much to talk about.' },
  { option: 'E', line: 'Sit next to someone you should know.' },
];

const FLOW = [
  {
    title: 'Apply',
    description:
      'A Tally form asks what you’re building, what you can offer and who you’d love to meet. About four minutes, no payment up front.',
  },
  {
    title: 'Hear back right away',
    description:
      'Each application creates a member record and sends an acknowledgment by email, and by text only if the person ticked the box asking for texts.',
  },
  {
    title: 'Get invited',
    description:
      'The founders build a table in the admin app and send invites. Members reply YES or NO by text, or tap a button in an email.',
  },
  {
    title: 'Seats fill themselves',
    description:
      'A YES confirms a seat or joins the waitlist if the table is full. A NO gives the seat to the next person waiting, who is told it opened up.',
  },
  {
    title: 'Reminders, then the venue',
    description:
      'Confirmed guests get a reminder the day before and the venue the morning of, so the location only goes to people who are coming.',
  },
  {
    title: 'Follow up',
    description:
      'The next morning, everyone at the table gets each other’s contact details, so the conversation can keep going.',
  },
];

const SAFEGUARDS = [
  'No text goes to anyone who didn’t opt in, or who replied STOP.',
  'Scheduled texts wait for 9am–8pm Eastern; direct replies go out right away.',
  'Every text is logged, and sending stays in dry-run mode until the carrier registration is approved.',
  'Email RSVPs need one deliberate tap on the site, because email security scanners open links on their own and would otherwise answer for people.',
  'Changing a dinner’s date tells its guests automatically, and they can drop out.',
  'Messages people write that the system can’t answer are forwarded to the founders instead of getting a canned reply.',
];

export default function CatalystSocial() {
  return (
    <PageLayout navbarKey="navbar-catalyst-social">
      <CaseStudyHero
        eyebrow="Case study · Startup"
        title="Catalyst Social"
        summary="Small dinners for founders and operators in Baltimore and DC, seated on purpose. I designed the brand and the experience, and built the site and the system that runs the dinners."
        logoSrc="/catalyst/logo.png"
        meta={[
          { label: 'Role', value: 'Product Designer' },
          { label: 'Timeline', value: 'Nov 2026 – present' },
          { label: 'Tools', value: TOOLS.map((tool) => tool.name).join(', ') },
          {
            label: 'Site',
            value: (
              <a href={SITE_URL} target="_blank" rel="noopener noreferrer">
                thecatalystsocial.com
              </a>
            ),
          },
        ]}
      />

      <section className="gutter pb-[56px] max-sm:pb-[32px]">
        <Figure
          src="/catalyst/home.jpg"
          alt="The Catalyst Social homepage: the headline 'Sit next to someone you should know' over a candlelit dinner table, with a card inviting visitors to join the waitlist"
          width={1600}
          height={1000}
          caption="The homepage sells a feeling, not a venue"
        />
      </section>

      <Prose className="pb-[48px] max-sm:pb-[28px]">
        <h2 id="overview" className="scroll-mt-[24px]">
          Overview
        </h2>
        <p>
          Networking events in Baltimore and DC tend to be big rooms, name badges and the
          same question over and over: so, what do you do? Catalyst Social is the
          opposite. About eight founders and operators share a table at a good local
          restaurant, seated so that what one person can give matches what someone else
          needs.
        </p>
        <p>
          The idea is in one line on the site: we’re not curating restaurants, we’re
          curating a feeling, the one where the stranger on your left becomes the call you
          make on Monday.
        </p>
        <p>
          I took the brand, the website and the system behind the dinners from a blank
          page to a live waitlist: applications, invites, RSVPs, waitlists, reminders and
          follow-ups, plus an admin app the founders use to run each table.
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
        <h2>Finding the feeling</h2>
        <p>
          Before any layout, I made three mood boards, each a different answer to what
          the night should feel like: a candlelit supper club, a high-energy spark, and
          modern heritage. Each one paired a palette and type with a tone of voice and a
          question the founders had to answer, like how much structure to put on the
          conversation, or how selective to be without shutting people out.
        </p>
        <p>
          From those I designed five complete homepage concepts, each with its own
          headline and point of view. Putting them side by side made the choice concrete
          for the founders instead of abstract.
        </p>
      </Prose>

      <section className="gutter pb-[24px] max-sm:pb-[16px]">
        <Figure
          src="/catalyst/concepts.jpg"
          alt="Five full homepage concepts side by side, labeled Option A to Option E, ranging from a light cream layout to a bold black and orange one to the dark brown and gold design that shipped"
          width={1600}
          height={516}
          caption="Five homepage concepts; Option E shipped"
        />
      </section>

      <section className="gutter pb-[56px] max-sm:pb-[32px]">
        <div className="measure mx-auto">
          {CONCEPTS.map((item) => (
            <div
              key={item.option}
              className="border-t border-[color:var(--hair-strong)] last:border-b py-[14px] flex items-baseline gap-4"
            >
              <span className="mono text-[11px] text-[color:var(--ink-42)] w-[64px] shrink-0">
                Option {item.option}
              </span>
              <span className="body-copy-sm">{item.line}</span>
            </div>
          ))}
        </div>
      </section>

      <Prose className="pb-[40px] max-sm:pb-[24px]">
        <h2>Show the table, not the room</h2>
        <p>
          The hardest thing to explain was the matching. “We seat you on purpose” sounds
          like every networking pitch. So the site shows it: an interactive seating chart
          where you tap a chair to meet who might be sitting there, what they give and what
          they need. A real estate developer rebuilding rowhouse blocks gives city
          know-how and needs tenants with a vision.
        </p>
        <p>
          Every sample guest is labeled “illustrative” on the page. Until real dinners
          happen, I didn’t want anyone to mistake a concept for a member.
        </p>
      </Prose>

      <section className="gutter pb-[56px] max-sm:pb-[32px]">
        <Figure
          src="/catalyst/seating.jpg"
          alt="An oval table with eight numbered seats; seat 3 is highlighted and a card describes an illustrative guest, The Developer, who gives real estate and city know-how and gets tenants with a vision"
          width={1600}
          height={572}
          caption="Tap a seat: what this guest gives, and what they need"
        />
      </section>

      <Prose className="pb-[40px] max-sm:pb-[24px]">
        <h2>The application is the matching</h2>
        <p>
          The waitlist form is styled as a ticket and asks the questions the seating
          depends on: what you give and what you need. It also asks for the first name
          tablemates will see, separate from your full name, and says up front that
          there’s no payment now and that food and drinks are paid at the restaurant.
        </p>
      </Prose>

      <section className="gutter pb-[56px] max-sm:pb-[32px]">
        <Figure
          src="/catalyst/waitlist.jpg"
          alt="The waitlist section headed 'Pull up a chair', with an application form styled as a ticket stub showing the next table date, 01.13, eight seats and the seat fee to be announced"
          width={1600}
          height={1000}
          caption="An application that reads like a ticket"
        />
      </section>

      <section className="section band-cream">
        <div className="micro-label mb-[24px]">Behind the page: how a seat gets filled</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[28px]">
          {FLOW.map((item, index) => (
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
        <h2>Designing for consent and trust</h2>
        <p>
          Texting people is personal, and it’s regulated. I treated the rules as part of
          the experience rather than an afterthought:
        </p>
        <ul>
          {SAFEGUARDS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          The founders run all of it from a small admin app: members, dinners, invites, a
          message log and a plain-language FAQ about how the system behaves. Members who
          haven’t agreed to texts get the same invites, confirmations and reminders by
          email.
        </p>

        <h2>Building it with AI</h2>
        <p>
          I built the site and the messaging system with Claude Code, on Next.js and
          Vercel. Working this way let me go from design decisions to working software in
          the same sitting, and keep both the design and the code to a standard: the
          project has automated unit, component and accessibility tests, including axe
          and keyboard checks on the real pages.
        </p>

        <h2>Where it stands</h2>
        <p>
          The site is live and the waitlist is open for the first dinners on January 13
          and January 27, 2027, in Baltimore and DC. Email invites are ready, and text
          messaging is built and running in dry-run mode while the carrier registration is
          approved.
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
        </div>
      </section>

      <NextProject title="Before Us" href="/work/before-us" />
    </PageLayout>
  );
}
