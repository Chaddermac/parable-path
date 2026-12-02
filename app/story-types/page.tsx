import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { StoryWheel } from "@/components/website/StoryWheel";
import { StorySymbol } from "@/components/website/StorySymbol";
import { publicStories } from "@/lib/website";
export const metadata: Metadata = { title: "Explore the eight stories", alternates: { canonical: "/story-types" } };
export default function StoryTypes() {
  return <main className="shell website-page"><section className="website-two-column website-page-intro"><div><p className="website-kicker">Eight ways to live your story</p><h1>Stories that move us.</h1><p className="website-lead">Explore eight recurring story patterns and the redemptive callings they can open toward.</p><p>You may recognize more than one. These are stories to reflect on, not fixed personality types.</p><Link href="/start" className="button-primary">Discover your story →</Link></div><StoryWheel /></section><div className="website-story-grid">{publicStories.map(({slug,room,profile,roomData,field,ink}) => <article key={room} className="website-story-tile website-color-card" style={{"--card-color":field,"--card-ink":ink} as CSSProperties}><StorySymbol room={room} /><p className="website-kicker">{profile.storyName} Story</p><h2><Link href={`/story-types/${slug}`}>{profile.callingName}</Link></h2><p>{roomData.trueStory}</p><Link href={`/story-types/${slug}`} className="website-text-link">Explore this story <span aria-hidden="true">→</span><span className="sr-only">: {profile.callingName}</span></Link></article>)}</div></main>;
}
