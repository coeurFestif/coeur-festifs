import React from "react";
import { Org } from "../data/partners";

/**
 * Endless row of logo tiles. The list is rendered twice and the track slides
 * by exactly one copy, so the loop is seamless; the copy is hidden from
 * assistive tech. Styles live in HomePage.css (.marquee).
 */
export const LogoMarquee: React.FC<{
  orgs: Org[];
  label: string;
  reverse?: boolean;
  seconds?: number;
  /** Repeat short lists so one copy is wider than the screen (no gap in the loop). */
  repeat?: number;
}> = ({ orgs, label, reverse, seconds = 40, repeat = 1 }) => {
  const row = Array.from({ length: repeat }, () => orgs).flat();
  return (
    <div
      className={`marquee${reverse ? " rev" : ""}`}
      role="region"
      aria-label={label}
      style={{ "--dur": `${seconds}s` } as React.CSSProperties}
    >
      <div className="track">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined}>
            {row.map((o, i) => {
              // Only the first occurrence of each logo is announced.
              const named = copy === 0 && i < orgs.length;
              return (
                <li key={`${i}-${o.name}`} title={o.name} aria-hidden={named ? undefined : true}>
                  <img src={o.img} alt={named ? o.name : ""} loading="lazy" decoding="async" />
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </div>
  );
};
