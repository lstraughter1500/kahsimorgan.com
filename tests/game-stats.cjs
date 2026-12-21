const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const api=require('../game-stats.js');
const source=fs.readFileSync('basketball-schedule.js','utf8');
const games=JSON.parse(source.match(/window\.KAHSI_BASKETBALL_SCHEDULE\s*=\s*(\[[\s\S]*?\n\]);/)[1]);
const ace=games.find(g=>g.id==='2026-11-28-1');
assert.equal(ace.opponent,'Ace Academy');assert.equal(ace.startTime,'2026-11-28T21:00:00-05:00');assert.equal(ace.boxScore,null);
assert.equal(api.aggregate([ace]).games,0);
const logan=games.find(g=>g.id==='2026-12-04-logan');
assert.equal(games.filter(g=>/Logan/.test(g.opponent)).length,1);
assert.equal(logan.date,'2026-12-05');assert.equal(logan.startTime,'2026-12-05T12:30:00-05:00');
assert.equal(api.result(logan).label,'W 72–54');
assert.equal(api.result({...logan,score:{capital:54,opponent:72}}).outcome,'L');
assert.equal(api.result({...logan,status:undefined}),null);
const stats=logan.boxScore.stats;
const shooting=api.shooting(stats);
assert.equal(shooting.fieldGoals.percentage.toFixed(1),'71.4');
assert.equal(shooting.threePointers.percentage.toFixed(1),'33.3');
assert.equal(shooting.freeThrows.percentage,75);
assert.equal(shooting.effectiveFieldGoals.percentage.toFixed(1),'78.6');
for(const team of ['capital','opponent'])assert.equal(logan.boxScore.quarters[team].reduce((a,b)=>a+b),logan.score[team]);
let season=api.aggregate(games);
assert.equal(season.games,3);assert.equal(season.counts.points.total,52);assert.equal(season.counts.points.average,52/3);
for(const key of ['steals','blocks','turnovers','personalFouls','offensiveRebounds']){
 assert.equal(stats[key],null);const totals={steals:[4,2],personalFouls:[7,2],offensiveRebounds:[1,1]};if(totals[key]){assert.equal(season.counts[key].total,totals[key][0]);assert.equal(season.counts[key].games,totals[key][1]);}else {assert.equal(season.counts[key].total,null);assert.equal(season.counts[key].games,0);}
}
const html=api.gameDetails(logan);
for(const text of ['#3','71.4%','33.3%','75%','78.6%','+24','Defensive rebounds','Quarter-by-quarter'])assert(html.includes(text),text);
for(const text of ['Steals','Blocks','Turnovers','Personal fouls','Offensive rebounds'])assert(!html.includes(text));
const second={status:'final',boxScore:{stats:{points:0,assists:1,fieldGoalsMade:1,fieldGoalsAttempted:1,threePointersMade:0,threePointersAttempted:0,freeThrowsMade:null,freeThrowsAttempted:null}}};
season=api.aggregate([logan,second,{status:'final',boxScore:{stats:{points:null}}},{status:'scheduled',boxScore:{stats:{points:999}}}]);
assert.equal(season.counts.points.games,2);assert.equal(season.counts.points.total,14);assert.equal(season.counts.points.average,7);
assert.equal(season.counts.rebounds.average,2);assert.equal(season.counts.rebounds.games,1);
assert.equal(season.shooting.fieldGoals.percentage,75); // 6 / 8, not average(5/7, 1/1).
assert.equal(season.shooting.freeThrows.percentage,75);
assert.equal(season.shooting.effectiveFieldGoals.percentage,81.25);
assert.equal(api.shooting({fieldGoalsMade:0,fieldGoalsAttempted:0}).fieldGoals.percentage,null);
// Render schedule cards at a time before Logan's scheduled tip-off: final status still excludes it.
const all={dataset:{basketballSchedule:'all'},addEventListener(){}}, upcoming={dataset:{basketballSchedule:'upcoming'},addEventListener(){}};
const dialog={setAttribute(){},addEventListener(){}};
class TestDate extends Date {static now(){return Date.parse('2026-12-05T09:00:00-05:00')}}
const document={querySelectorAll:s=>s==='[data-basketball-schedule]'?[all,upcoming]:[],createElement:()=>dialog,body:{append(){}},addEventListener(){}};
vm.runInNewContext(source,{window:{KahsiGameStats:{...api,renderSeason(){}},setInterval(){}},document,Intl,Date:TestDate,TextEncoder,encodeURIComponent});
assert(all.innerHTML.includes('W 72–54'));assert(all.innerHTML.includes('View Game Stats'));assert(!upcoming.innerHTML.includes(logan.id));
assert(upcoming.innerHTML.includes('7:00 PM ET'));assert(!upcoming.innerHTML.includes('2026-12-12-3'));assert.equal((upcoming.innerHTML.match(/data-game-id=/g)||[]).length,5);
const expected=['game-stats.js','basketball-schedule.js','event-countdown.js','styles.css','basketball-schedule.html','index.html'];
for(const file of expected)assert.equal(fs.readFileSync(file,'utf8'),fs.readFileSync('dist/'+file,'utf8'));
console.log('PASS: single updated Logan fixture, final W/L states, exact box score and quarters, omitted missing stats, per-stat denominators, true recorded zero, weighted shooting/eFG, upcoming exclusion, scheduled times, and matching deployment files.');
// Exercise both dialog branches without contacting the attendance service.
const listeners={},cardHandlers={};let focused=null,attaches=0,stops=0;
const control=selector=>({addEventListener(type,fn){cardHandlers[selector+':'+type]=fn;},focus(){focused=selector;}});
const modal={dataset:{},open:false,innerHTML:'',setAttribute(){},querySelector:control,addEventListener(type,fn){listeners[type]=fn;},showModal(){this.open=true;},close(){this.open=false;listeners.close?.();}};
const allCards={dataset:{basketballSchedule:'all'},addEventListener(type,fn){cardHandlers['cards:'+type]=fn;}};
const fakeDoc={querySelectorAll:s=>s==='[data-basketball-schedule]'?[allCards]:[],createElement:()=>modal,querySelector:control,body:{append(){},classList:{add(){},remove(){}}},addEventListener(){}};
const context={window:{KahsiGameStats:{...api,renderSeason(){}},KahsiAttendance:{attach(){attaches++;return ()=>stops++;}},setInterval(){}},document:fakeDoc,Intl,Date:TestDate,TextEncoder,encodeURIComponent,URL,Blob};
vm.runInNewContext(source,context);
const open=id=>cardHandlers['cards:click']({target:{closest:()=>({dataset:{gameId:id}})}});
open(logan.id);
assert(modal.open);assert(modal.innerHTML.includes('12:30 PM ET'));assert(modal.innerHTML.includes('Kahsi Morgan'));assert(modal.innerHTML.includes('Final'));
assert(!modal.innerHTML.includes('game-rsvp-button'));assert(!modal.innerHTML.includes('Add to Calendar'));assert.equal(attaches,0);
for(const provider of ['google.com/maps/dir','maps.apple.com','waze.com/ul'])assert(modal.innerHTML.includes(provider));
cardHandlers['.game-back-schedule:click']();assert(!modal.open);assert(focused.includes(logan.id));
open('2026-12-22-7');assert(modal.innerHTML.includes('7:00 PM ET'));assert(modal.innerHTML.includes('game-rsvp-button'));assert(modal.innerHTML.includes('Add to Calendar'));assert.equal(attaches,1);
modal.close();assert.equal(stops,1);
// A final record does not trigger the countdown, even before its scheduled time.
const nodes=Object.fromEntries(['.countdown-section','[data-next-event-title]','[data-next-event-details]','[data-countdown-days]','[data-countdown-hours]','[data-countdown-minutes]','[data-countdown-seconds]'].map(key=>[key,{textContent:'',classList:{toggle(){},add(){},remove(){}},setAttribute(){}}]));
vm.runInNewContext(fs.readFileSync('event-countdown.js','utf8'),{window:{KAHSI_BASKETBALL_SCHEDULE:games,setInterval(){}},document:{querySelector:key=>nodes[key] || null},Date:TestDate});
assert.equal(nodes['[data-next-event-title]'].textContent,'at Herbert Hoover');
console.log('PASS: final popup includes stats/time/maps with a working return button and restored focus; upcoming popup retains calendar/attendance; completed Logan is excluded from countdown.');

const greenbrier=games.find(g=>g.id==='2026-12-08-2');
assert.equal(games.filter(g=>g.id===greenbrier.id).length,1);
assert.equal(api.result(greenbrier).label,'W 55–53');
const greenShots=api.shooting(greenbrier.boxScore.stats);
for(const [key,expected] of [['fieldGoals','27.3'],['twoPointers','100.0'],['threePointers','20.0'],['freeThrows','62.5']])assert.equal(greenShots[key].percentage.toFixed(1),expected);
const combined=api.aggregate(games);
assert.equal(combined.counts.points.average,52/3);assert.equal(combined.counts.rebounds.average,3);assert.equal(combined.counts.assists.average,7/3);assert.equal(combined.counts.plusMinus.average,49/3);
assert.equal(combined.counts.defensiveRebounds.total,8);assert.equal(combined.counts.personalFouls.games,2);assert.equal(combined.counts.personalFouls.average,3.5);
assert.equal(combined.shooting.fieldGoals.made,15);assert.equal(combined.shooting.fieldGoals.attempted,32);
assert.equal(combined.shooting.threePointers.made,7);assert.equal(combined.shooting.threePointers.attempted,23);
assert.equal(combined.shooting.freeThrows.made,15);assert.equal(combined.shooting.freeThrows.attempted,20);
assert.equal(combined.shooting.twoPointers.games,2);
open(greenbrier.id);
for(const text of ['#3','13','27.3%','100%','20%','62.5%','+11','Second-leading scorer','Defensive rebounds','Personal fouls','Quarter-by-quarter scoring'])assert(modal.innerHTML.includes(text),text);
assert(!modal.innerHTML.includes('View Game Recap'));assert(!modal.innerHTML.includes('game-rsvp-button'));
assert(allCards.innerHTML.includes('View Game Stats'));
modal.close();
console.log('PASS: Greenbrier East uses the same game-stats popup; complete recorded box score and two-point shooting; season averages and weighted shooting totals include both games without missing-stat dilution.');

open('2026-12-12-3');assert(modal.innerHTML.includes('Canceled'));assert(!modal.innerHTML.includes('game-rsvp-button'));assert(!modal.innerHTML.includes('Add to Calendar'));modal.close();
assert(allCards.innerHTML.includes('schedule-canceled-stamp'));assert(allCards.innerHTML.includes('data-game-status="canceled"'));
console.log('PASS: canceled Charleston Catholic stays in full schedule with a stamp, has no RSVP/calendar, and is skipped by upcoming games and countdown.');

const south=games.find(g=>g.id==='2026-12-15-4');assert.equal(games.filter(g=>g.id===south.id).length,1);assert.equal(api.result(south).label,'W 50–39');
for(const team of ['capital','opponent'])assert.equal(south.boxScore.quarters[team].reduce((a,b)=>a+b),south.score[team]);
assert.equal(south.boxScore.stats.blocks,null);assert.equal(south.boxScore.stats.turnovers,null);
const southShots=api.shooting(south.boxScore.stats);for(const [key,value] of [['fieldGoals',50],['twoPointers',75],['threePointers',40],['freeThrows',87.5]])assert.equal(southShots[key].percentage,value);
open(south.id);for(const text of ['W','25','+14','50%','40%','87.5%','Game Highlights','17 points off turnovers','<video controls'])assert(modal.innerHTML.includes(text),text);assert(!/technical/i.test(modal.innerHTML));assert(!modal.innerHTML.includes('Watch Full Game'));modal.close();
console.log('PASS: South win, quarter totals, exact recorded stats, no technical foul or unrecorded zeros, shared native highlights, and three-game season aggregation.');

// Final scores without player box scores must not dilute season statistics.
for (const [id,capital,opponent,label] of [['2026-12-18-5',52,54,'L 52–54'],['2026-12-19-6',24,58,'L 24–58']]) {
 const game=games.find(g=>g.id===id);
 assert.equal(games.filter(g=>g.id===id).length,1);
 assert.equal(game.status,'final');assert.equal(game.score.capital,capital);assert.equal(game.score.opponent,opponent);assert.equal(game.boxScore,null);
 assert.equal(api.result(game).label,label);assert(all.innerHTML.includes(label));assert(!upcoming.innerHTML.includes(id));
 open(id);assert(modal.innerHTML.includes('Final'));assert(modal.innerHTML.includes('Individual statistics have not been recorded'));assert(!modal.innerHTML.includes('game-rsvp-button'));assert(!modal.innerHTML.includes('Add to Calendar'));modal.close();
}
assert.equal(api.aggregate(games).games,3);
console.log('PASS: North Marion and Morgantown finals are single losses with correct scores, no invented box scores, no effect on recorded season averages, and countdown advances to Herbert Hoover.');
