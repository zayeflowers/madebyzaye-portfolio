"use client";

import React from 'react';

export interface Tool {
  name: string;
  href: string;
  /** What the tool does in this project, in a sentence. */
  use: string;
}

interface BuiltWithProps {
  tools: Tool[];
  label?: string;
  /** Background band. Use paper when it sits next to a cream section. */
  band?: 'cream' | 'paper';
}

/** A case study's stack: each tool, linked, with what it was used for. */
const BuiltWith: React.FC<BuiltWithProps> = ({ tools, label = 'Built with', band = 'cream' }) => {
  return (
    <section
      className={`section ${
        // On paper, the next section's own top padding supplies the gap.
        band === 'cream' ? 'band-cream' : '!pb-0'
      }`}
    >
      <div className="micro-label mb-[24px]">{label}</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-[28px]">
        {tools.map((tool) => (
          <div
            key={tool.name}
            className="border-t border-[color:var(--hair-strong)] py-[22px] max-sm:py-[18px]"
          >
            <h3 className="display t-xs">
              <a
                href={tool.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[color:var(--red)]"
              >
                {tool.name}
              </a>
            </h3>
            <p className="body-copy-sm mt-[8px]">{tool.use}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BuiltWith;
