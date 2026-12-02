"use client";
import { useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
const point = (angle: number, radius: number) => ({ x: 240 + Math.cos(angle * Math.PI / 180) * radius, y: 240 + Math.sin(angle * Math.PI / 180) * radius });
function sector(index: number) {
  const start = -112.5 + index * 45, end = start + 45;
  const a = point(start, 220), b = point(end, 220), c = point(end, 78), d = point(start, 78);
  return `M${a.x},${a.y}A220,220 0 0 1 ${b.x},${b.y}L${c.x},${c.y}A78,78 0 0 0 ${d.x},${d.y}Z`;
}
export function StoryWheelExplorer({stories,symbols}:{stories:ReadonlyArray<{room:string;slug:string;label:string;field:string;ink:string}>;symbols:ReactNode[]}) {
  const [active, setActive] = useState<number | null>(null);
  const selected = active === null ? null : stories[active];
  return <div className="website-wheel-explorer"><div className="website-wheel" aria-label="Explore the eight ParablePath stories">
    <svg viewBox="0 0 480 480" className="website-wheel-segments" role="group" aria-label="Story Wheel">
      {stories.map((story, index) => {
        const pos = point(-90 + index * 45, 150);
        return <Link href={`/story-types/${story.slug}`} key={story.room} className={`website-wheel-story${active === index ? " is-active" : ""}`} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} aria-label={`Explore the ${story.label} story`}>
          <title>{story.label} · {story.room === "lost" ? "Lost" : story.room.charAt(0).toUpperCase()+story.room.slice(1)} Story. Select to explore.</title>
          <path d={sector(index)} fill={story.field} stroke="#ffffff" strokeWidth="3" />
          <foreignObject x={pos.x-57} y={pos.y-42} width="114" height="92" aria-hidden="true"><div className="website-wheel-unit" style={{color:story.ink}}>{symbols[index]}<span>{story.label}</span></div></foreignObject>
        </Link>;
      })}
      <circle cx="240" cy="240" r="78" fill="#ffffff" stroke="#062c6615" />
    </svg>
    <Link href="/story-types" className="website-wheel-center" aria-label="Explore all eight stories"><Image src="/parablepath-logo.png" alt="" width={150} height={150} /></Link>
  </div><div className="website-wheel-hint" aria-live="polite">{selected ? <><strong>{selected.label}</strong><span>Open this story to explore its invitation <span aria-hidden="true">→</span></span></> : <><strong>Where does your curiosity lead?</strong><span>Choose any icon, name, or segment to explore.</span></>}</div></div>;
}
