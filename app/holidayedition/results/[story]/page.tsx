import { holidayCardPath, holidayLinkPreviewPath } from "@/lib/holiday/card-formats";
import type { CSSProperties } from "react";
import { holidayArtwork } from "@/lib/holiday/artwork";
import { ResultCardScene } from "@/components/holiday/ResultCardScene";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HolidayTypes } from "@/components/holiday/HolidayTypes";
import { TypologyGlobe, WinterStar } from "@/components/holiday/WinterArtwork";
import { HolidayActions, HolidayConversion, HolidayResultView, HolidayFeedback } from "@/components/holiday/HolidayActions";
import { holidayResults } from "@/lib/holiday/results";
import { holidayEngagement } from "@/lib/holiday/engagement";
import { HolidayStoryDepth } from "@/components/holiday/HolidayStoryDepth";
import { HolidayCrew, HolidayPersonalConversion } from "@/components/holiday/HolidayEngagement";
import { isPattern, parseStories, resultPath, parseResponseCount, interpretResponses } from "@/lib/holiday/scoring";
type Props = { params: Promise<{ story: string }>; searchParams: Promise<{ also?: string | string[]; responses?: string | string[] }> };
export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { story } = await params;
  const leaders = parseStories(story);
  const { responses } = await searchParams;
  const count = parseResponseCount(responses);
  if (story === "no-match" || (count !== null && count < 8)) return { title:"A story still unfolding | ParablePath Holiday Edition", description:"The quiz didn’t find a clear holiday match. Explore your deeper story.", robots:{index:false}, openGraph:{title:"A story still unfolding", images:[{url:`https://parablepath.com${holidayCardPath("quiz")}`,width:1200,height:630}]} };
  if (!leaders) return { title: "Holiday story unavailable", robots: { index: false } };
  const title = `${count !== null && count < 12 ? "A story to explore: " : ""}${leaders.map(p => holidayResults[p].name).join(" + ")}`;
  const url = `https://parablepath.com/holidayedition/results/${story}${count !== null && count < 12 ? `?responses=${count}` : ""}`;
  return { title: `${title} | ParablePath Holiday Edition`, description: "A playful holiday reflection. Discover your own holiday story in 16 questions.", alternates: { canonical: url }, openGraph: { title, url, description: "What’s your holiday story? Take the ParablePath Holiday Edition.", images: [{ url: `https://parablepath.com${holidayLinkPreviewPath(story,count !== null && count < 12)}`, width: 1200, height: 630 }] }, twitter: { card: "summary_large_image", title, images: [`https://parablepath.com${holidayLinkPreviewPath(story,count !== null && count < 12)}`] } };
}
export default async function HolidayResultPage({ params, searchParams }: Props) {
  const { story } = await params;
  const { also, responses } = await searchParams;
  const count = parseResponseCount(responses);
  if (responses !== undefined && count === null) notFound();
  if (story !== "no-match" && !parseStories(story)) notFound();
  const scoredCount = count ?? (story === "no-match" ? 0 : 16);
  const interpretation = interpretResponses(scoredCount);
  if (story === "no-match" && interpretation !== "insufficient") notFound();
  const tentative = interpretation === "tentative";
  if (interpretation === "insufficient") return <main className="holiday holiday-results">
    <HolidayResultView leaders={[]} interpretation="insufficient"/>
    <section className="holiday-no-match"><WinterStar/><p className="holiday-eyebrow">Your story is still unfolding</p><h1>We didn’t find a clear holiday match.</h1><p>You chose a story-based response to {scoredCount} of 16 questions. That’s useful information, too. These holiday scenarios may simply not capture how you show up.</p><p>You don’t need to squeeze your story into an answer that doesn’t fit. Explore the full ParablePath assessment for a broader reflection.</p><p className="holiday-fine">This pilot needs at least eight story-based responses to suggest a holiday story. That’s a provisional interpretation rule, not a validated confidence level.</p></section>
    <HolidayConversion/><HolidayFeedback leaders={[]} interpretation="insufficient"/><HolidayTypes/><Link className="holiday-back" href="/holidayedition">Try the holiday quiz again →</Link>
  </main>;
  const leaders = parseStories(story);
  if (!leaders) notFound();
  const secondary = [...new Set(typeof also === "string" ? also.split(",").filter(isPattern).filter(p => !leaders.includes(p)) : [])];
  const names = leaders.map(p => holidayResults[p].name).join(" + ");
  return <main className="holiday holiday-results"><HolidayResultView leaders={leaders} interpretation={interpretation}/>
    <header className="holiday-primary-reveal"><div><p className="holiday-eyebrow">{tentative ? "A tentative holiday story to explore" : leaders.length > 1 ? "Your equally plausible Holiday Stories" : "Your Holiday Story"}</p><h1>{leaders.length === 1 ? holidayResults[leaders[0]].name : "The season holds more than one story."}</h1>{leaders.length === 1 ? <><p className="holiday-recognition">{holidayEngagement[leaders[0]].recognition}</p><p className="holiday-calling">Your deeper ParablePath calling: <strong>{holidayResults[leaders[0]].calling}</strong></p></> : <p>Keep the threads that resonate. No one story has to describe all of you.</p>}</div>{leaders.length === 1 ? <TypologyGlobe pattern={leaders[0]} large/> : <WinterStar className="reference-tie-star"/>}</header>
    {tentative && <section className="holiday-tentative" role="note"><h2>A tentative story to explore</h2><p>You chose {scoredCount} story-based responses and {16-scoredCount} no-match responses. Treat {leaders.length > 1 ? "these stories" : "this story"} as a suggestion, and keep what resonates.</p><p className="holiday-fine">These are provisional pilot rules, not validated statistical confidence levels.</p></section>}
    {leaders.length > 1 && <p className="holiday-subtitle">These stories tied for your highest score. Each is equally worth exploring.</p>}
    <div id="holiday-result" className="holiday-result-grid">{leaders.map(pattern => { const result = holidayResults[pattern]; return <article key={pattern} className="holiday-result" style={{ "--story-color":holidayArtwork[pattern].color } as CSSProperties}><ResultCardScene/>
      <div className="reference-result-intro"><TypologyGlobe pattern={pattern} large/><div><p className="holiday-eyebrow">{tentative ? "A tentative holiday story" : leaders.length > 1 ? "Equally plausible story" : "Your Holiday Story"}</p>
      <h2>{leaders.length === 1 ? "A story you may recognize" : result.name}</h2>{leaders.length > 1 && <><p className="holiday-recognition">{holidayEngagement[pattern].recognition}</p><p className="holiday-calling">Your deeper ParablePath calling: {result.calling}</p></>}
      <p>{result.description}</p></div></div>
      <HolidayStoryDepth story={pattern}/>
      <details className="holiday-pattern-details"><summary>More patterns and gifts you may recognize</summary><div className="reference-result-depth"><section><h3>Patterns under holiday stress</h3><ul>{result.shadowPatterns.map(text => <li key={text}>{text}</li>)}</ul></section><section><h3>The Gift You Bring</h3><ul>{result.gifts.map(text => <li key={text}>{text}</li>)}</ul></section></div></details>
      <p className="holiday-fine">{result.name} connects to the {result.calling} calling in ParablePath.</p>
      <HolidayActions names={names} path={resultPath(leaders, secondary, scoredCount)} story={pattern} tentative={tentative}/>
      <HolidayPersonalConversion story={pattern}/>
    </article>; })}</div>
    {secondary.length > 0 && <section className="holiday-secondary"><h2>Another thread worth exploring</h2><p>Within one point of your leading {leaders.length > 1 ? "stories" : "story"}. These may resonate, too.</p>{secondary.map(p => <Link key={p} href={resultPath([p], [], scoredCount)}>{holidayResults[p].name} · {holidayResults[p].calling} ↗</Link>)}</section>}
    <HolidayCrew/><HolidayFeedback leaders={leaders} interpretation={interpretation}/><p className="holiday-fine">A seasonal reflection, not a permanent identity or a validated psychological assessment. A shared result link contains story names and, when needed, a response count; no answer history or category scores.</p>
    <Link className="holiday-back" href="/holidayedition">Take the holiday quiz →</Link>
  </main>;
}
