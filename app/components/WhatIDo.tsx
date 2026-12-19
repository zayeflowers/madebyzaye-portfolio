"use client";

import React from "react";
import SectionHeading from './SectionHeading';

const WHAT_I_DO = [
  {
    title: "UX Design",
    description: "Crafting intuitive, scalable experiences rooted in empathy and systems thinking.",
  },
  {
    title: "Accessible, Plain-Language Design",
    description: "Plain words and WCAG 2.2 accessibility, so products work for everyone, including people in a hard moment.",
  },
  {
    title: "Frontend with AI",
    description: "Prototyping and shipping real products with React / Next.js and AI tools like Cursor and Claude Code.",
  },
  {
    title: "Responsible AI",
    description: "Human review and content checks built in, like the step that caught misquotes in Before Us's AI-generated library.",
  },
  {
    title: "Product Thinking",
    description: "Balancing strategy and execution to launch products like Before Us and Catalyst Social.",
  },
  {
    title: "Creative Direction",
    description: "Shaping visual identity and storytelling across product, brand, and motion design.",
  },
];

export default function WhatIDo() {
  return (
    <section className="section band-cream">
      <SectionHeading title="What I do" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-[28px]">
        {WHAT_I_DO.map((item, index) => (
          <div
            key={item.title}
            className="border-t border-[color:var(--hair-strong)] py-[26px] max-sm:py-[20px] group"
          >
            <span className="mono text-[11px] text-[color:var(--ink-42)]">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="display t-xs mt-[12px] transition-colors group-hover:text-[color:var(--red)]">
              {item.title}
            </h3>
            <p className="body-copy-sm mt-[10px]">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
