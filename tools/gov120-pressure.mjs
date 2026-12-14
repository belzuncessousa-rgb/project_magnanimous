// node tools/gov120-pressure.mjs <presidencies.json>
import { readFileSync } from 'node:fs';
const attempts = JSON.parse(readFileSync(process.argv[2], 'utf8'));
if (!attempts.length) throw new Error('Empty run');
const groups = new Map();
for (const row of attempts) {
  if (row.warnings.length && row.ending !== 'rejected') throw new Error(row.name);
  if (!groups.has(row.plan)) groups.set(row.plan, []);
  groups.get(row.plan).push(row);
}
const played = entries => entries.filter(r => !r.warnings.length);
const vote = r => ['reelected','defeated'].includes(r.ending);
const won = r => r.ending === 'reelected';
const mean = numbers => numbers.length ? +(numbers.reduce((a,b)=>a+b,0)/numbers.length).toFixed(2) : null;
console.table([...groups].map(([plan,entries]) => {
  const terms = played(entries);
  return {
    plan, tried:entries.length, refused:entries.length-terms.length, played:terms.length,
    voted:terms.filter(vote).length, won:terms.filter(won).length,
    clean:terms.filter(r=>r.integrity==='clean').length, unpaid:terms.filter(r=>r.overdue>0).length,
    works:terms.filter(r=>r.built>0).length, services:terms.filter(r=>r.social==='broad').length,
    livingChange:mean(terms.map(r=>r.country.col)), gdpPercent:mean(terms.map(r=>r.country.gdpPct)),
  };
}));
// Same tax proposal and ownership. Exclude any later appropriation refused on either side.
// The two packages differ in early spending and review priorities, not just a Justice switch.
const works=played(groups.get('works') ?? []);
const audits=played(groups.get('works-audit') ?? []);
const matched=works.flatMap(standard => {
  const other=audits.find(r=>r.name===standard.name);
  if (!other || standard.built!==2 || other.built!==2) return [];
  return [{name:standard.name, original:standard.ending, review:other.ending,
    livingGap:+(other.country.col-standard.country.col).toFixed(2),
    growthGap:+(other.country.gdpPct-standard.country.gdpPct).toFixed(2)}];
});
console.table(matched);
console.log({attempts:attempts.length, played:played(attempts).length, pairs:matched.length,
  meanLivingGap:mean(matched.map(x=>x.livingGap)),meanGrowthGap:mean(matched.map(x=>x.growthGap))});
