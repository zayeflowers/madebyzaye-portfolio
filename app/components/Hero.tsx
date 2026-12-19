"use client";

import React from 'react';
import Link from 'next/link';

interface Fact {
  key: string;
  value: string;
  href?: string;
}

const FACTS: Fact[] = [
  { key: 'Based in', value: 'Baltimore / DC' },
  { key: 'Experience', value: '12 years' },
];

const Hero: React.FC = () => {
  return (
    <section className="gutter pt-[88px] pb-[72px] max-sm:pt-[34px] max-sm:pb-[30px] grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-[26px] lg:gap-[72px] items-end animate-rise">
      <div>
        <h1 className="display t-hero">
          Design with purpose. Build for impact<span className="red-period">.</span>
        </h1>

        <p className="lede mt-[36px] max-sm:mt-[20px]">
          I design and build technology that connects people to information,
          institutions and each other. Twelve years of product design at CNN,
          GEICO, IHG and Publicis Sapient, from election night to insurance
          claims. Now building civic, cultural and community tools in Baltimore
          and DC.
        </p>

        <div className="flex gap-3 max-sm:gap-[10px] mt-[38px] max-sm:mt-[24px] max-sm:flex-col">
          <Link className="pill pill--dark" href="/work">
            See the work
          </Link>
          <Link className="pill pill--ghost" href="/about">
            About me
          </Link>
        </div>
      </div>

      {/* Facts column — only the live status row shows on mobile */}
      <div className="facts max-sm:border-t-0">
        {FACTS.map((fact) => (
          <div key={fact.key} className="fact max-sm:hidden">
            <div className="fact-k">{fact.key}</div>
            <div className="fact-v display">
              {fact.href ? (
                <Link
                  href={fact.href}
                  className="transition-colors hover:text-[color:var(--red)]"
                >
                  {fact.value}
                </Link>
              ) : (
                fact.value
              )}
            </div>
          </div>
        ))}

        <div className="fact max-sm:flex max-sm:items-center max-sm:justify-between max-sm:border-b-0 max-sm:border-t max-sm:border-[color:var(--hair)] max-sm:pt-4 max-sm:pb-0">
          <div className="fact-k">Status</div>
          <div className="fact-live max-sm:mt-0 max-sm:text-[14px]">
            <span className="dot" />
            Open to civic and mission-driven roles
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
