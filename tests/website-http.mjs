// Read-only route regression: node tests/website-http.mjs http://127.0.0.1:3032
import assert from 'node:assert/strict';
const origin=process.argv[2]??'http://127.0.0.1:3032';
const stories=['table-maker','bridger','healer','mentor','innovator','multiplier','waymaker','awakener'];
const paths=['/','/story-types','/parables','/how-it-works','/about','/start','/assessment','/contact','/privacy','/terms',...stories.flatMap(slug=>[`/story-types/${slug}`,`/parables/${slug}`]),'/holidayedition','/holidayedition/results/boundary'];
for(const path of paths){
  const response=await fetch(new URL(path,origin));
  assert.equal(response.status,200,path);
  const html=await response.text();
  assert.ok(html.includes('ParablePath'),path);
  if(path==='/')assert.ok(html.includes('Live your'));
  if(path==='/story-types')assert.equal((html.match(/class="website-story-tile website-color-card"/g)??[]).length,8);
  if(path==='/parables')assert.equal((html.match(/class="website-story-tile website-parable-tile website-color-card"/g)??[]).length,8);
  if(path==='/holidayedition/results/boundary')assert.ok(html.includes('/holiday/globes/bridger.webp'));
}
console.info(`Passed ${paths.length} website and Holiday route checks.`);
