import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { rooms } from "../lib/content.ts";
import { formationResultByRoom } from "../lib/parablepath/popular/results.ts";
import { publicStories, storyFromSlug } from "../lib/website.ts";

test("each canonical room has exactly one browsable public story with its original reflection content", () => {
  assert.deepEqual(publicStories.map(story => story.room).sort(), rooms.map(room => room.id).sort());
  assert.equal(new Set(publicStories.map(story => story.slug)).size, rooms.length);
  for(const story of publicStories){
    assert.match(story.slug,/^[a-z]+(?:-[a-z]+)*$/);
    assert.equal(storyFromSlug(story.slug)?.room,story.room);
    assert.equal(story.profile,formationResultByRoom[story.room]);
    assert.equal(story.roomData.id,story.room);
  }
  assert.equal(storyFromSlug("not-a-story"),undefined);
  assert.equal(storyFromSlug("table-maker")?.room,"lost");
  assert.equal(storyFromSlug("healer")?.room,"control");
});

test("all exact app medallion crops stay within the supplied artwork",()=>{
  const bytes=readFileSync(new URL("../public/brand/story-symbols.png",import.meta.url));
  const width=bytes.readUInt32BE(16),height=bytes.readUInt32BE(20);
  assert.equal(width,1254); assert.equal(height,1254);
  for(const {crop:[x,y,size]} of publicStories){ assert.ok(x>=0&&y>=0&&size>0); assert.ok(x+size<=width&&y+size<=height); }
});

test("app-inspired story colors keep their paired labels readable, including hover and curved overlays", () => {
  function luminance(hex: string, brightness = 1, overlay = 0) {
    const channels = hex.slice(1).match(/../g)!.map(channel => {
      const value = (parseInt(channel, 16) / 255 * (1-overlay) + overlay) * brightness;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  }
  for (const story of publicStories) {
    for (const brightness of [1, 0.94]) {
      for(const overlay of [0,18/255]){
        const field = luminance(story.field, brightness, overlay), ink = luminance(story.ink);
        const contrast = (Math.max(field,ink) + 0.05) / (Math.min(field,ink) + 0.05);
        assert.ok(contrast >= 4.5, `${story.label} label contrast: ${contrast.toFixed(2)}:1`);
      }
    }
  }
});

test("the website uses app visual language without app-only navigation or Holiday changes",()=>{
  const css=readFileSync(new URL('../app/website.css',import.meta.url),'utf8');
  const header=readFileSync(new URL('../components/SiteHeader.tsx',import.meta.url),'utf8');
  const home=readFileSync(new URL('../app/page.tsx',import.meta.url),'utf8');
  assert.ok(css.includes('--website-cream:#ffffff'));
  assert.ok(css.includes('.website-color-card::before'));
  assert.ok(header.includes('website-desktop-nav'));
  assert.ok(!header.includes('bottom-tabs'));
  assert.ok(home.includes('Live your'));
  assert.ok(home.includes('Your result is an invitation, not a label.'));
  assert.ok(home.includes('href="/start"'));
});

test("wheel buttons preview canonical stories without navigating until the explicit profile link",()=>{
  const css=readFileSync(new URL('../app/website.css',import.meta.url),'utf8');
  assert.ok(css.includes('.website-wheel-story .website-story-symbol { transform:none; }'), 'Icons stay static');
  assert.ok(css.includes('transform:translate(var(--wheel-x),var(--wheel-y)) scale(1.015)'), 'Only wedges lift outward like the app');
  assert.ok(css.includes('.website-wheel-story path { transform:none !important; }'), 'Respect reduced motion');
  const wheel=readFileSync(new URL('../components/website/StoryWheelExplorer.tsx',import.meta.url),'utf8');
  assert.ok(wheel.startsWith('"use client";'));
  assert.ok(!wheel.includes('onFocus='), 'Focus must not change the selected story');
  assert.ok(!wheel.includes('onMouseEnter='), 'Hover must not change the selected story');
  assert.ok(wheel.includes('<foreignObject'));
  assert.ok(wheel.includes('aria-live="polite"'));
  assert.ok(wheel.includes('role="button"'));
  assert.ok(wheel.includes('onClick={() => setActive(index)}'));
  assert.ok(wheel.includes("event.key==='Enter'||event.key===' '"));
  assert.ok(wheel.includes('selected.trueStory'));
  assert.ok(wheel.includes('selected.practice'));
  assert.ok(wheel.includes('href={`/story-types/${selected.slug}`}'));
  assert.ok(!wheel.includes('@/lib/website'), 'Do not bundle canonical profile data for hover effects');
  assert.ok(publicStories.every(story=>story.ink==='#ffffff'));
  assert.equal(storyFromSlug('waymaker')?.label,'WayMaker');
});

test("the denser website layout uses the supplied full header logo",()=>{
  const header=readFileSync(new URL('../components/SiteHeader.tsx',import.meta.url),'utf8');
  const css=readFileSync(new URL('../app/website.css',import.meta.url),'utf8');
  assert.ok(header.includes('/brand/parablepath-glass-wordmark.webp'));
  assert.ok(!header.includes('className="website-wordmark"'));
  assert.ok(css.includes('max-width:550px'));
  assert.ok(css.includes('padding-top:52px; padding-bottom:52px'));
  assert.ok(css.includes('.website-hero-background::before'));
});
