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
    use: 'Hosting, preview deploys, analytics and the daily job that sends reminders and restaurant details.',
  },
  {
    name: 'Tally',
    href: 'https://tally.so/',
    use: 'The application form. A webhook turns each submission into a member record.',
  },
  {
    name: 'Neon Postgres & Drizzle',
    href: 'https://neon.tech/',
    use: 'The database of members, dinners, invites, payments and every message sent.',
  },
  {
    name: 'Stripe',
    href: 'https://stripe.com/',
    use: 'Saved cards, single dinners and memberships.',
  },
  {
    name: 'Twilio',
    href: 'https://www.twilio.com/',
    use: 'Text invites, YES/NO replies, reminders and STOP handling.',
  },
  {
    name: 'Resend',
    href: 'https://resend.com/',
    use: 'Application acknowledgments, email RSVPs and the morning-after introductions.',
  },
  {
    name: 'Vitest, Playwright & axe',
    href: 'https://playwright.dev/',
    use: 'Unit, component and end-to-end tests, plus automated accessibility and keyboard checks.',
  },
  {
    name: 'Claude Code',
    href: 'https://www.claude.com/product/claude-code',
    use: 'My AI coding partner for building the site, the messaging system and the admin app.',
  },
];

const ROLE = [
  'Brand and visual direction',
  'Product and service design',
  'Content design and voice',
  'Homepage concepts and prototyping',
  'Admin app design',
  'Front-end and back-end build',
  'Messaging, payment and consent design',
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
      'A form asks what you’re building, what you can offer and who you’d love to meet. After it, you can save a card or skip that step.',
  },
  {
    title: 'Hear back right away',
    description:
      'Each application creates a member record and sends an acknowledgment by email, and by text only if the person ticked the box asking for texts.',
  },
  {
    title: 'Get invited',
    description:
      'The founders choose the guests in the admin app and send invites. Members reply YES or NO by text, or tap a button in an email.',
  },
  {
    title: 'Seats fill themselves',
    description:
      'A YES takes a seat, or joins the waitlist if the table is full. A NO gives the seat to the next person waiting, who is told it opened up.',
  },
  {
    title: 'Get the restaurant',
    description:
      'Guests who have paid get the name and address the day before, and again that morning. The location only goes to people who are coming.',
  },
  {
    title: 'Meet the table again',
    description:
      'The next morning, each guest gets an email with a card for everyone they sat with. Contact details appear only for people who agreed to share them, and phone numbers never do.',
  },
];

const SAFEGUARDS = [
  'No text goes to anyone who didn’t opt in, or who replied STOP.',
  'Scheduled texts wait for 9am–8pm Eastern; direct replies go out right away.',
  'Every message is logged, and sending stays in dry-run mode until it’s deliberately switched on.',
  'Email RSVPs need one deliberate tap on the site, because email security scanners open links on their own and would otherwise answer for people. The founders’ sign-in links work the same way.',
  'Changing a dinner’s date tells its guests by default, and they can drop out.',
  'Messages people write that the system can’t answer are forwarded to the founders instead of getting a canned reply.',
  'Card numbers stay with Stripe. The site never sees them.',
];

const SMALL_TEAM = [
  {
    lead: 'Everyone signs in as themselves,',
    rest: 'with a one-time link sent by email. An activity log shows who changed what.',
  },
  {
    lead: 'Every message is on record,',
    rest: 'with who sent it or a note that it was automatic.',
  },
  {
    lead: 'Answers live in the product.',
    rest: 'A plain-language FAQ explains how the system behaves, with previews of the messages guests get.',
  },
  {
    lead: 'The usual tools are one click away.',
    rest: 'The sidebar links to the services the founders already use, and each owner can reorder their own.',
  },
];

export default function CatalystSocial() {
  return (
    <PageLayout navbarKey="navbar-catalyst-social">
      <CaseStudyHero
        eyebrow="Case study · Startup"
        title="Catalyst Social"
        summary="Small dinners for founders and business owners in Baltimore and DC, seated on purpose. I designed the brand and the experience, then built the site, the system that runs the dinners and the admin app the founders work from."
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
          src="/catalyst/home.webp"
          alt="The Catalyst Social homepage: the headline 'Sit next to someone you should know' over a candlelit dinner table, with a card inviting visitors to join the club"
          width={2400}
          height={1500}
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
          opposite. About eight founders and business owners share a table at a good
          local restaurant, seated so that what one person can give matches what someone else
          needs.
        </p>
        <p>
          The idea is in one line on the site: we’re not curating restaurants, we’re
          curating a feeling, the one where the stranger on your left becomes the call you
          make on Monday.
        </p>
        <p>
          There are two products here. Guests see a warm, candlelit site and a handful
          of short messages. The founders see everything it takes to make that feel
          effortless: who’s coming, who hasn’t replied, who has paid, which restaurant
          still needs booking. I designed and built both, from a blank page to a working
          business.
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
          Every sample guest is labeled “illustrative” on the page. I didn’t want anyone to
          mistake an example for a member.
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
          The application is styled as a ticket and asks the questions the seating
          depends on: what you give and what you need. It takes about four minutes, and
          it says up front that there’s no charge to apply and that food and drinks are
          paid at the restaurant.
        </p>
      </Prose>

      <section className="gutter pb-[56px] max-sm:pb-[32px]">
        <Figure
          src="/catalyst/application-ticket.webp"
          alt="The section headed 'Pull up a chair', with an application form styled as a ticket and a stub showing the next table, January 12"
          width={2400}
          height={1500}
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
        <h2>Getting the payment moment right</h2>
        <p>
          When to ask for money took several tries. The seat fee started out in the
          confirmation message. Then it moved to right after the application, which
          meant paying before we’d found you a seat, with a promise to refund if we
          couldn’t.
        </p>
        <p>
          The version that stayed separates the two. You can save a card when you apply,
          and nothing is charged that day. The card is charged only when you say yes to
          a dinner and get a seat. If you haven’t saved one, or it’s declined, your seat
          is held and you get a payment link. The invite email tells people with a saved
          card what a yes will cost before they answer.
        </p>
        <p>
          One dinner is $35. A membership is $49 a month and covers up to two.
        </p>

        <h2>The other side of the table: the founders’ admin</h2>
        <p>
          The admin began in November as a single password-protected page: create a
          dinner, invite people, read the message log. That was enough to test the idea.
          It wasn’t enough to run a business from.
        </p>
        <p>
          The first dinner was on December 16. In the days around it, the work the
          founders were doing by hand became clear: recording who had paid and how,
          handling ticket sales from other sites, keeping restaurant details in one
          place, following up with guests. I rebuilt the admin around that work, with a
          frame, a navigation and a page for each job.
        </p>
        <p>
          The guest side is candlelit and slow. The admin borrows its type and palette
          but has a different job, so it uses a pine sidebar, a quiet grey background
          and cream cards. Color is saved for things that mean something.
        </p>

        <h3>Start with what needs a person</h3>
        <p>
          The overview answers three questions in order: how are we doing, what needs
          me, and what’s next.
        </p>
      </Prose>

      <section className="gutter pb-[56px] max-sm:pb-[32px]">
        <Figure
          src="/catalyst/admin-overview.webp"
          alt="The admin overview: revenue totals, a Needs attention card with four items, and a dark panel for the next dinner showing seven of eight seats confirmed"
          width={2400}
          height={1500}
          caption="The overview: money, what needs a founder, then the next dinner. Shown with demo data"
        />
      </section>

      <Prose className="pb-[40px] max-sm:pb-[24px]">
        <p>
          “Needs attention” lists only what a founder has to act on: a message that
          didn’t go through, a dinner without a restaurant, a payment we couldn’t match
          to anyone. Each item says when it’s needed by if there’s a deadline, and links
          to the place to fix it. When there’s nothing to do, the card disappears.
        </p>
        <p>
          Below it, the next dinner gets the only dark panel in the admin. It shows the
          countdown, a dot for each seat, who hasn’t replied and the forecast for that
          evening.
        </p>

        <h3>A checklist nobody has to tick</h3>
        <p>
          The Dinners page shows every table with its seats, waitlist and unanswered
          invites. Open one and it starts with what happens next, from choosing the
          restaurant to the morning-after email. Each step says whether it’s yours or
          the site’s.
        </p>
      </Prose>

      <section className="gutter pb-[24px] max-sm:pb-[16px]">
        <Figure
          src="/catalyst/admin-dinners.webp"
          alt="A list of upcoming and past dinners with columns for seats, waitlist, no reply and status"
          width={2400}
          height={1500}
          caption="Every dinner, with seats, waitlist and replies at a glance"
        />
      </section>

      <section className="gutter pb-[56px] max-sm:pb-[32px]">
        <Figure
          src="/catalyst/admin-dinner-checklist.webp"
          alt="A dinner’s page: a checklist in three groups, before the dinner, messages to guests and after the dinner, with the site’s own steps marked Automatic"
          width={2400}
          height={1500}
          caption="What happens next: the site’s steps and the founders’, in one list"
        />
      </section>

      <Prose className="pb-[40px] max-sm:pb-[24px]">
        <p>
          Nobody checks anything off. Each step is worked out from what’s already
          recorded, so the list can’t drift from what really happened. The overview’s
          “Needs attention” card is built from the same steps, so the two always agree.
        </p>
        <p>
          I took the same approach to attendance. My first design asked the founders to
          mark who came. But guests who can’t make it already reply NO to the reminder,
          which frees their seat. So anyone still confirmed when dinner starts counts as
          there, and the founders mark only the no-shows.
        </p>

        <h3>People, not records</h3>
        <p>
          The directory puts a face or initials beside every name, because the founders
          are seating people, not rows. You can narrow it by name, area code, city or
          how someone found us. Consent to texts sits in the table itself, so it’s clear
          who can be texted and who replied STOP.
        </p>
        <p>
          Each member’s page gathers their profile, payments, messages and dinner
          history. Search opens from anywhere with ⌘K.
        </p>
      </Prose>

      <section className="gutter pb-[56px] max-sm:pb-[32px]">
        <Figure
          src="/catalyst/admin-members.webp"
          alt="The members directory: filters above a table of members with faces, phone numbers, city, text consent, email and total paid"
          width={2400}
          height={1500}
          caption="Members: who they are, how to reach them and whether they said yes to texts"
        />
      </section>

      <Prose className="pb-[40px] max-sm:pb-[24px]">
        <h3>Knowing what’s working</h3>
        <p>
          Once people were arriving from different places, the founders needed to know
          which ones led to paying guests. The Acquisition page follows one group at a
          time: everyone who first got in touch in the period you pick, and what they’ve
          done since. Founders can also make tagged campaign links and QR codes there.
        </p>
        <p>
          With small numbers it’s easy to fool yourself, so the page is candid about its
          limits. It shows how many people have a known source, and reminds you that
          recent contacts have had less time to pay. Founders, free guests and test
          accounts are left out. Ad spend and site visits aren’t recorded, so there are
          no figures that would need them.
        </p>
      </Prose>

      <section className="gutter pb-[56px] max-sm:pb-[32px]">
        <Figure
          src="/catalyst/admin-acquisition.webp"
          alt="The acquisition page: four summary figures above a line chart comparing new contacts with those now paying over 90 days"
          width={2400}
          height={1500}
          caption="Acquisition: where people come from, and which sources bring in paying guests"
        />
      </section>

      <Prose className="pb-[40px] max-sm:pb-[24px]">
        <h3>Built for a small team</h3>
        <ul>
          {SMALL_TEAM.map((item) => (
            <li key={item.lead}>
              <strong>{item.lead}</strong> {item.rest}
            </li>
          ))}
        </ul>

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
          Members who haven’t agreed to texts get the same invites, confirmations and
          reminders by email.
        </p>

        <h2>Building it with AI</h2>
        <p>
          I built the site, the messaging system and the admin app with Claude Code, on
          Next.js and Vercel. Working this way let me go from a design decision to
          working software in the same sitting. The admin went from one page to a full
          app in under six weeks.
        </p>
        <p>
          Speed only helps if the quality holds. The brand rules, design tokens and
          accessibility requirements are written down in the project, where both people
          and AI tools follow them. More than 700 automated tests check the logic and
          the components, and separate checks cover contrast, keyboard focus and reduced
          motion on the real pages.
        </p>
        <p>
          To design the admin honestly, I also needed it to look lived in. A script
          fills a local copy with six months of invented members, dinners and payments,
          so I could judge each screen full of data without using anyone’s real details.
          The admin screenshots here use that demo data.
        </p>

        <h2>Where it stands</h2>
        <p>
          The first dinner was held in December 2026. The site is live and taking
          applications for four January dinners: the 12th and 26th in Baltimore, and the
          13th and 27th in DC. Single dinners and memberships are open, and the founders
          run each table from the admin.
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
