/* Recorded box scores only. Null means unrecorded, never a zero contribution. */
(function (root) {
  const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  // One video reference for the highlights page and this game's box score.
  const gameVideos = {
    '2026-12-22-7': { embed: 'https://www.youtube.com/embed/ySx1bJrUg7k?si=8M-Y_CuBtscAodjD&start=1397', url: 'https://www.youtube.com/watch?v=ySx1bJrUg7k&t=1397s', title: 'Capital at Herbert Hoover — December 22, 2026' },
    '2026-12-18-5': { embed: 'https://www.youtube.com/embed/d_C8VG8hzGo?si=r0D1Q90NdBd5c_W-&start=815', url: 'https://www.youtube.com/watch?v=d_C8VG8hzGo&t=815s', title: 'Capital vs. North Marion — December 18, 2026' },
    '2026-12-19-6': { embed: 'https://www.youtube.com/embed/ilk9Pv1Ah6k?si=sxLJn89X22Gvv4Ol&start=960', url: 'https://www.youtube.com/watch?v=ilk9Pv1Ah6k&t=960s', title: 'Capital vs. Morgantown — December 19, 2026' },
    '2026-12-15-4': { landscape: true, src: 'assets/basketball-parkersburg-south-2026-12-15-highlights.mp4', poster: 'assets/basketball-parkersburg-south-2026-12-15-poster.jpg', title: 'Kahsi Morgan vs. Parkersburg South · December 15, 2026' },
    '2026-12-08-2': { embed: 'https://www.youtube.com/embed/q2r_ZMTrnSs?si=j_h9oB49WQTVanPx&start=2341', url: 'https://www.youtube.com/watch?v=q2r_ZMTrnSs&t=2341s', title: 'Capital at Greenbrier East — December 8, 2026' },
    '2026-12-04-logan': { src: 'assets/basketball-logan-2026-12-05-highlights.mp4', poster: 'assets/basketball-logan-2026-12-05-poster.jpg', url: 'https://www.instagram.com/reel/DglNxNSS0ny/', title: 'Capital vs. Logan · December 5, 2026' }
  };
  // Shared album: previews load small images; the viewer saves the original JPEGs.
  const greenbrierPhotos = Array.from({length:14}, (_, index) => {
    const name = `IMG_${5454 + index}`;
    const descriptions = ['pregame warmups', 'team introductions', 'a high-five during introductions', 'pregame introductions', 'a jump shot', 'a three-point shot', 'bringing the ball up court', 'on court with a teammate', 'handling the ball against Greenbrier East', 'a pass under defensive pressure', 'returning to the bench', 'directing the offense', 'celebrating a basket', 'on court after a play'];
    return {src:`assets/greenbrier-east-2026-12-08/${name}.jpg`, thumbnail:`assets/greenbrier-east-2026-12-08/${name}-preview.jpg`, alt:`Kahsi Morgan — ${descriptions[index]} at Greenbrier East, December 8, 2026`};
  });
  const photosForGame = gameId => gameId === '2026-12-08-2' ? greenbrierPhotos : [];
  function gamePhotos(gameId) {
    const photos = photosForGame(gameId);
    if (!photos.length) return '';
    const featured = [1,5,9];
    return `<section id="greenbrier-game-photos" class="game-photo-album" aria-label="Greenbrier East game photos"><div class="game-photo-heading"><div><h3>Game Photos</h3><p>Greenbrier East · December 8, 2026</p></div><span>${photos.length} photos</span></div><div class="game-photo-previews">${featured.map((index, position) => `<button type="button" data-game-photo="${escapeHTML(gameId)}" data-photo-index="${index}" aria-haspopup="dialog" aria-label="View photo ${index+1} of ${photos.length}: ${escapeHTML(photos[index].alt)}"><img src="${photos[index].thumbnail}" alt="${escapeHTML(photos[index].alt)}" loading="lazy" width="640" height="960">${position===2?`<span>+${photos.length-3} more</span>`:''}</button>`).join('')}</div><button type="button" class="button secondary gallery-view-all" data-game-photo="${escapeHTML(gameId)}" data-photo-index="0" aria-haspopup="dialog">View All ${photos.length} Photos ↗</button><p class="game-photo-hint">Open a photo to download or save it to your device.</p></section>`;
  }
  function gameHighlights(gameId, showHeading = true) {
    const video = gameVideos[gameId];
    if (!video) return '';
    const startSeconds = Number(video.embed?.match(/[?&]start=(\d+)/)?.[1] || 0);
    const startLabel = `${Math.floor(startSeconds / 60)}:${String(startSeconds % 60).padStart(2, '0')}`;
    if (video.embed) return `<section class="game-reel" style="margin-bottom:22px">${showHeading?'<h3 class="box-subheading">Watch Full Game</h3>':''}<div style="position:relative;aspect-ratio:16/9"><iframe data-game-youtube src="${escapeHTML(video.embed)}" title="${escapeHTML(video.title)} — Full Game" width="560" height="315" style="position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:8px" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><p class="game-no-venue" style="margin-top:8px"><a href="${escapeHTML(video.url)}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a> · Starts at ${startLabel}</p></section>`;

    return `<section class="game-reel">${showHeading?'<h3 class="box-subheading">Game Highlights</h3>':''}<figure class="basketball-highlight-video" style="width:${video.landscape?'100%':'min(100%,400px)'};margin:12px auto"><video controls playsinline preload="none" poster="${video.poster}" aria-label="${escapeHTML(video.title)}"><source src="${video.src}" type="video/mp4">Your browser does not support embedded video. <a href="${video.src}">Watch the video</a>.</video><figcaption><strong>${escapeHTML(video.title)}</strong>${video.url?`<a style="color:#dbe7ff" href="${video.url}" target="_blank" rel="noopener noreferrer">View original on Instagram ↗</a>`:''}</figcaption></figure></section>`;
  }
  const recorded = value => typeof value === 'number' && Number.isFinite(value);
  const countingFields = ['points','rebounds','defensiveRebounds','assists','plusMinus','steals','blocks','turnovers','personalFouls','offensiveRebounds'];
  const pairs = [['fieldGoals','fieldGoalsMade','fieldGoalsAttempted'],['twoPointers','twoPointersMade','twoPointersAttempted'],['threePointers','threePointersMade','threePointersAttempted'],['freeThrows','freeThrowsMade','freeThrowsAttempted']];
  const percent = (made, attempted) => attempted > 0 ? made / attempted * 100 : null;
  const number = value => Number(value.toFixed(1)).toString();
  const signed = value => value > 0 ? '+' + number(value) : number(value);
  function result(game) {
    const score = game.score;
    if (game.status !== 'final' || !score || !recorded(score.capital) || !recorded(score.opponent)) return null;
    const outcome = score.capital > score.opponent ? 'W' : score.capital < score.opponent ? 'L' : 'T';
    return {...score, outcome, label: `${outcome} ${score.capital}–${score.opponent}`};
  }
  function shooting(stats) {
    const summary = {};
    pairs.forEach(([key,made,attempted]) => {
      if (recorded(stats[made]) && recorded(stats[attempted])) summary[key] = { made:stats[made], attempted:stats[attempted], percentage:percent(stats[made],stats[attempted]) };
    });
    if (recorded(stats.fieldGoalsMade) && recorded(stats.fieldGoalsAttempted) && recorded(stats.threePointersMade)) summary.effectiveFieldGoals = { percentage: percent(stats.fieldGoalsMade + .5 * stats.threePointersMade, stats.fieldGoalsAttempted) };
    return summary;
  }
  function aggregate(games) {
    const recordedGames = games.filter(g => g.status === 'final' && g.boxScore?.stats);
    const counts = {};
    countingFields.forEach(key => {
      const values = recordedGames.map(g => g.boxScore.stats[key]).filter(recorded);
      counts[key] = { games:values.length, total:values.length ? values.reduce((a,b)=>a+b,0) : null, average:values.length ? values.reduce((a,b)=>a+b,0)/values.length : null };
    });
    const shots = {};
    pairs.forEach(([key,made,attempted]) => {
      const entries = recordedGames.map(g=>g.boxScore.stats).filter(s=>recorded(s[made]) && recorded(s[attempted]));
      if (entries.length) {
        const totalMade=entries.reduce((sum,s)=>sum+s[made],0), totalAttempted=entries.reduce((sum,s)=>sum+s[attempted],0);
        shots[key] = { made:totalMade, attempted:totalAttempted, percentage:percent(totalMade,totalAttempted), games:entries.length };
      }
    });
    // eFG requires both FG and three-point makes; games missing either are excluded.
    const entries=recordedGames.map(g=>g.boxScore.stats).filter(s=>recorded(s.fieldGoalsMade) && recorded(s.fieldGoalsAttempted) && recorded(s.threePointersMade));
    if(entries.length) shots.effectiveFieldGoals = { percentage:percent(entries.reduce((sum,s)=>sum+s.fieldGoalsMade+.5*s.threePointersMade,0),entries.reduce((sum,s)=>sum+s.fieldGoalsAttempted,0)), games:entries.length };
    return { games:recordedGames.length, counts, shooting:shots, includesScrimmages:recordedGames.some(g=>/scrimmage/i.test(g.note || '')) };
  }
  function metrics(stats, season=false) {
    const fields=[['points',season?'Points / game':'Points'],['rebounds',season?'Rebounds / game':'Rebounds'],['assists',season?'Assists / game':'Assists'],['plusMinus',season?'Plus/minus / game':'Plus/minus']];
    return `<dl class="box-metrics">${fields.filter(([key])=>recorded(stats[key]) && stats[key]!==0).map(([key,label])=>`<div><dt>${label}</dt><dd>${key==='plusMinus'?signed(stats[key]):number(stats[key])}</dd></div>`).join('')}</dl>`;
  }
  function shootingCards(summary) {
    const labels={fieldGoals:'Field goals',twoPointers:'Two-pointers',threePointers:'Three-pointers',freeThrows:'Free throws',effectiveFieldGoals:'Effective FG'};
    return `<div class="box-shooting">${Object.entries(summary).map(([key,shot])=>`<div class="box-shot"><div><span>${labels[key]}</span><strong>${recorded(shot.percentage)?number(shot.percentage)+'%':'—'}</strong></div>${recorded(shot.percentage)?`<progress max="${key==='effectiveFieldGoals'?150:100}" value="${shot.percentage}" aria-label="${labels[key]} ${number(shot.percentage)} percent"></progress>`:''}<small>${recorded(shot.made)?`${shot.made}/${shot.attempted} made`:'(FGM + 0.5 × 3PM) / FGA'}</small></div>`).join('')}</div>`;
  }
  function gameDetails(game) {
    const box=game.boxScore;
    if(!box?.stats) return '<p class="box-pending">Individual statistics have not been recorded for this game.</p>' + gameHighlights(game.id) + gamePhotos(game.id);
    const stats=box.stats;
    const secondary=[['defensiveRebounds','Defensive rebounds'],['offensiveRebounds','Offensive rebounds'],['steals','Steals'],['blocks','Blocks'],['turnovers','Turnovers'],['personalFouls','Personal fouls']].filter(([key])=>recorded(stats[key]) && stats[key]!==0);
    const quarters=box.quarters;
    const hasQuarters=quarters && ['capital','opponent'].every(key=>Array.isArray(quarters[key]) && quarters[key].length===4 && quarters[key].every(recorded));
    return `<section class="game-box-score" aria-labelledby="box-player-title"><div class="box-section-heading"><p>Individual game statistics</p><h3 id="box-player-title">Kahsi Morgan${Number.isInteger(box.playerNumber)?` <span>| #${box.playerNumber}</span>`:''}</h3></div>${metrics(stats)}${box.highlights?`<p class="game-no-venue" style="margin-top:12px">${escapeHTML(box.highlights)}</p>`:''}${secondary.length?`<dl class="box-secondary">${secondary.map(([key,label])=>`<div><dt>${label}</dt><dd>${stats[key]}</dd></div>`).join('')}</dl>`:''}<h4 class="box-subheading">Shooting</h4>${shootingCards(shooting(stats))}</section>${hasQuarters?`<section class="quarter-score"><h3>Quarter-by-quarter scoring</h3><div class="quarter-scroll"><table><caption class="sr-only">Team scoring by quarter and final score</caption><thead><tr><th scope="col">Team</th>${[1,2,3,4].map(q=>`<th scope="col">Q${q}</th>`).join('')}<th scope="col">Final</th></tr></thead><tbody>${[['capital','Capital'],['opponent',game.opponent.replace(/ Wildcats$/,'')]].map(([key,label])=>`<tr><th scope="row">${escapeHTML(label)}</th>${quarters[key].map(points=>`<td>${points}</td>`).join('')}<td><strong>${game.score?.[key] ?? quarters[key].reduce((a,b)=>a+b,0)}</strong></td></tr>`).join('')}</tbody></table></div></section>`:''}` + (box.teamHighlights?.length?`<section class="quarter-score"><h3>Game Notes</h3><ul class="game-no-venue" style="padding-left:20px">${box.teamHighlights.map(note=>`<li>${escapeHTML(note)}</li>`).join('')}</ul></section>`:'') + gameHighlights(game.id) + gamePhotos(game.id);
  }
  function renderSeason(games) {
    const season=aggregate(games);
    document.querySelectorAll('[data-season-stats]').forEach(container=>{
      if(!season.games) {container.hidden=true;return;}
      container.hidden=false;
      const averages=Object.fromEntries(Object.entries(season.counts).filter(([,item])=>recorded(item.average)).map(([key,item])=>[key,item.average]));
      const totals=Object.entries(season.counts).filter(([,item])=>recorded(item.total)).map(([key,item])=>({key,...item}));
      const labels={points:'Points',rebounds:'Rebounds',defensiveRebounds:'Defensive rebounds',assists:'Assists',plusMinus:'Plus/minus',steals:'Steals',blocks:'Blocks',turnovers:'Turnovers',personalFouls:'Personal fouls',offensiveRebounds:'Offensive rebounds'};
      container.innerHTML=`<div class="box-section-heading"><p>2026–27 Basketball · Recorded games</p><h2>Kahsi’s Season Stats</h2></div>${metrics(averages,true)}<p class="season-stat-note">${season.games} game${season.games===1?'':'s'} with recorded statistics${season.includesScrimmages?' · Includes scrimmages':''}. Each average uses only games where that statistic was recorded.</p><details class="season-stat-breakdown"><summary>View recorded totals &amp; shooting</summary><dl class="season-totals">${totals.map(item=>`<div><dt>${labels[item.key]}</dt><dd>${item.key==='plusMinus'?signed(item.total):number(item.total)} <small>across ${item.games} recorded game${item.games===1?'':'s'}</small></dd></div>`).join('')}</dl>${shootingCards(season.shooting)}<p class="season-stat-note">Shooting percentages use total recorded makes and attempts. Unrecorded stats are excluded.</p></details>`;
    });
  }
  const api={fullGameVideos: () => Object.entries(gameVideos).filter(([,video]) => video.embed).sort(([left],[right]) => right.localeCompare(left)).map(([gameId,video]) => ({gameId,...video})),gamePhotos,photosForGame,recorded,result,shooting,aggregate,gameDetails,renderSeason,gameHighlights,videoForGame: id => gameVideos[id]};
  if(typeof module==='object' && module.exports) module.exports=api;
  else root.KahsiGameStats=api;
})(typeof window!=='undefined'?window:globalThis);
