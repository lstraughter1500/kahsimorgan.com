// One source for homepage, full schedule, game details, and countdown.
// Dates/addresses: Capital Men's Basketball 2026–2027 updated schedule.
// Results: set status to "final", add score and boxScore as shown for Logan.
// Preserve game IDs; unknown player statistics must be null or omitted.
// Shooting percentages and season summaries derive from recorded makes/attempts.
// Unknown times stay null. When confirmed, set startTime to a full ISO timestamp,
// e.g. "2026-12-08T19:00:00-05:00" (Eastern Standard Time for this season).
window.KAHSI_BASKETBALL_SCHEDULE = [
  {
    "id": "2026-11-28-1",
    "date": "2026-11-28",
    "startTime": "2026-11-28T21:00:00-05:00",
    "opponent": "Ace Academy",
    "title": "vs Ace Academy",
    "kind": "Exhibition",
    "event": "Canada Exhibition Invitational",
    "note": "",
    "venue": null,
    "address": null,
    "boxScore": null
  },
  {
    "id": "2026-12-04-logan",
    "date": "2026-12-05",
    "startTime": "2026-12-05T12:30:00-05:00",
    "opponent": "Logan Wildcats",
    "title": "vs Logan Wildcats",
    "kind": "Home",
    "event": "",
    "note": "Scrimmage",
    "venue": "Capital High School Gymnasium",
    "address": "1500 Greenbrier Street, Charleston, WV 25311",
    "status": "final",
    "score": {
      "capital": 72,
      "opponent": 54
    },
    "boxScore": {
      "playerNumber": 3,
      "stats": {
        "points": 14,
        "rebounds": 2,
        "defensiveRebounds": 2,
        "assists": 3,
        "fieldGoalsMade": 5,
        "fieldGoalsAttempted": 7,
        "threePointersMade": 1,
        "threePointersAttempted": 3,
        "freeThrowsMade": 3,
        "freeThrowsAttempted": 4,
        "plusMinus": 24,
        "steals": null,
        "blocks": null,
        "turnovers": null,
        "personalFouls": null,
        "offensiveRebounds": null
      },
      "quarters": {
        "capital": [
          24,
          15,
          20,
          13
        ],
        "opponent": [
          12,
          15,
          15,
          12
        ]
      }
    }
  },
  {
    "id": "2026-12-08-2",
    "date": "2026-12-08",
    "startTime": "2026-12-08T19:30:00-05:00",
    "opponent": "Greenbrier East",
    "title": "at Greenbrier East",
    "kind": "Away",
    "event": "",
    "note": "",
    "venue": "Greenbrier East High School Gymnasium",
    "address": "273 Spartan Lane, Lewisburg, WV 24901",
    "status": "final",
    "score": {
      "capital": 55,
      "opponent": 53
    },
    "boxScore": {
      "playerNumber": 3,
      "stats": {
        "points": 13,
        "rebounds": 3,
        "assists": 3,
        "steals": 2,
        "plusMinus": 11,
        "defensiveRebounds": 3,
        "personalFouls": 3,
        "fieldGoalsMade": 3,
        "fieldGoalsAttempted": 11,
        "twoPointersMade": 1,
        "twoPointersAttempted": 1,
        "threePointersMade": 2,
        "threePointersAttempted": 10,
        "freeThrowsMade": 5,
        "freeThrowsAttempted": 8
      },
      "quarters": {
        "capital": [
          12,
          8,
          17,
          18
        ],
        "opponent": [
          4,
          18,
          14,
          17
        ]
      },
      "highlights": "Second-leading scorer, team-high +11 plus/minus, and tied for the team lead in assists."
    }
  },
  {
    "id": "2026-12-12-3",
    "date": "2026-12-12",
    "startTime": "2026-12-12T15:00:00-05:00",
    "opponent": "Charleston Catholic",
    "title": "at Charleston Catholic",
    "kind": "Away",
    "event": "",
    "note": "",
    "venue": "Charleston Catholic Athletic Facility",
    "address": "1 Players Club Dr, Charleston, WV 25311",
    "status": "canceled"
  },
  {
    "id": "2026-12-15-4",
    "date": "2026-12-15",
    "startTime": "2026-12-15T19:00:00-05:00",
    "opponent": "Parkersburg South",
    "title": "vs Parkersburg South",
    "kind": "Home",
    "event": "",
    "note": "",
    "venue": "Capital High School Gymnasium",
    "address": "1500 Greenbrier Street, Charleston, WV 25311",
    "status": "final",
    "score": {
      "capital": 50,
      "opponent": 39
    },
    "boxScore": {
      "playerNumber": 3,
      "stats": {
        "points": 25,
        "rebounds": 4,
        "defensiveRebounds": 3,
        "offensiveRebounds": 1,
        "assists": 1,
        "steals": 2,
        "personalFouls": 4,
        "plusMinus": 14,
        "fieldGoalsMade": 7,
        "fieldGoalsAttempted": 14,
        "twoPointersMade": 3,
        "twoPointersAttempted": 4,
        "threePointersMade": 4,
        "threePointersAttempted": 10,
        "freeThrowsMade": 7,
        "freeThrowsAttempted": 8,
        "blocks": null,
        "turnovers": null
      },
      "highlights": "Kahsi led Capital with 25 points, including four three-pointers, and recorded four rebounds, two steals and a +14 plus/minus.",
      "teamHighlights": [
        "Capital scored 17 points off turnovers and put together an 8–0 run.",
        "The Cougars recorded 10 assists, led by Darius Thomas with five; Davien Denham led the team with five rebounds.",
        "Capital made 7 of 11 two-point attempts (64%) and earned 22 free-throw attempts."
      ],
      "quarters": {
        "capital": [
          14,
          11,
          7,
          18
        ],
        "opponent": [
          9,
          6,
          9,
          15
        ]
      }
    }
  },
  {
    "id": "2026-12-18-5",
    "date": "2026-12-18",
    "startTime": "2026-12-18T20:00:00-05:00",
    "opponent": "North Marion",
    "title": "vs North Marion",
    "kind": "Tournament",
    "event": "Hope Gas Holiday Classic",
    "note": "",
    "venue": "Morgantown High School Gymnasium",
    "address": "109 Wilson Avenue, Morgantown, WV 26501",
    "status": "final",
    "score": {
      "capital": 52,
      "opponent": 54
    },
    "boxScore": {
      "playerNumber": 3,
      "stats": {
        "points": 8,
        "rebounds": 5,
        "defensiveRebounds": 5,
        "offensiveRebounds": null,
        "assists": 3,
        "steals": 1,
        "blocks": null,
        "turnovers": 2,
        "personalFouls": 3,
        "plusMinus": -5,
        "fieldGoalsMade": 2,
        "fieldGoalsAttempted": 6,
        "twoPointersMade": 1,
        "twoPointersAttempted": 2,
        "threePointersMade": 1,
        "threePointersAttempted": 4,
        "freeThrowsMade": 3,
        "freeThrowsAttempted": 5
      },
      "quarters": {
        "capital": [
          12,
          12,
          15,
          13
        ],
        "opponent": [
          15,
          10,
          12,
          17
        ]
      },
      "highlights": "Kahsi recorded eight points, five defensive rebounds, three assists and one steal in Capital’s 52–54 loss to North Marion.",
      "teamHighlights": [
        "Capital scored seven points off turnovers and put together 7–0 and 10–0 scoring runs.",
        "Four offensive rebounds led to eight second-chance points; Isaiah Scott led Capital with 29 points.",
        "The Cougars shot 18/33 from the field (54.5%), including 9/15 from three (60%) and 9/18 on two-point attempts (50%).",
        "Capital committed 10 turnovers, which led to eight North Marion points."
      ]
    }
  },
  {
    "id": "2026-12-19-6",
    "date": "2026-12-19",
    "startTime": "2026-12-19T15:30:00-05:00",
    "opponent": "Morgantown",
    "title": "vs Morgantown",
    "kind": "Tournament",
    "event": "Hope Gas Holiday Classic",
    "note": "",
    "venue": "Morgantown High School Gymnasium",
    "address": "109 Wilson Avenue, Morgantown, WV 26501",
    "status": "final",
    "score": {
      "capital": 24,
      "opponent": 58
    },
    "boxScore": null
  },
  {
    "id": "2026-12-22-7",
    "date": "2026-12-22",
    "startTime": "2026-12-22T19:30:00-05:00",
    "opponent": "Herbert Hoover",
    "title": "at Herbert Hoover",
    "kind": "Away",
    "event": "",
    "note": "",
    "venue": "Herbert Hoover High School Gymnasium",
    "address": "775 Husky Way, Elkview, WV 25071",
    "boxScore": {
      "playerNumber": 3,
      "stats": {
        "points": 15,
        "rebounds": 7,
        "defensiveRebounds": 7,
        "offensiveRebounds": null,
        "assists": 4,
        "steals": 2,
        "blocks": null,
        "turnovers": 1,
        "personalFouls": 3,
        "plusMinus": 6,
        "fieldGoalsMade": 5,
        "fieldGoalsAttempted": 7,
        "twoPointersMade": 2,
        "twoPointersAttempted": 2,
        "threePointersMade": 3,
        "threePointersAttempted": 5,
        "freeThrowsMade": 2,
        "freeThrowsAttempted": 4
      },
      "quarters": {
        "capital": [
          13,
          13,
          16,
          14
        ],
        "opponent": [
          6,
          12,
          12,
          20
        ]
      },
      "highlights": "Kahsi and Isaiah Scott shared the team scoring lead with 15 points apiece. Kahsi led Capital with seven rebounds and four assists, adding two steals and a +6 plus/minus.",
      "teamHighlights": [
        "Capital scored 10 points off turnovers and put together a 10–0 run.",
        "The Cougars assisted on nine of their 16 baskets; Kahsi led the team with four assists and seven rebounds.",
        "Capital shot 16/25 from the field (64%), including 6/12 from three (50%) and 10/13 on two-point attempts (76.9%).",
        "The Cougars scored 18 points at the free-throw line on 23 attempts (78.3%)."
      ]
    },
    "status": "final",
    "score": {
      "capital": 56,
      "opponent": 50
    }
  },
  {
    "id": "2026-12-29-8",
    "date": "2026-12-29",
    "startTime": null,
    "opponent": "Shady Spring",
    "title": "vs Shady Spring",
    "kind": "Tournament",
    "event": "Little General Battle for the Armory",
    "note": "",
    "venue": "Beckley-Raleigh County Convention Center",
    "address": "200 Armory Drive, Beckley, WV 25801"
  },
  {
    "id": "2026-12-30-9",
    "date": "2026-12-30",
    "startTime": null,
    "opponent": "To Be Announced",
    "title": "vs To Be Announced",
    "kind": "Tournament",
    "event": "Little General Battle for the Armory",
    "note": "",
    "venue": "Beckley-Raleigh County Convention Center",
    "address": "200 Armory Drive, Beckley, WV 25801"
  },
  {
    "id": "2027-01-07-10",
    "date": "2027-01-07",
    "startTime": "2027-01-07T19:00:00-05:00",
    "opponent": "Parkersburg",
    "title": "vs Parkersburg",
    "kind": "Home",
    "event": "",
    "note": "",
    "venue": "Capital High School Gymnasium",
    "address": "1500 Greenbrier Street, Charleston, WV 25311"
  },
  {
    "id": "2027-01-13-11",
    "date": "2027-01-13",
    "startTime": "2027-01-13T19:00:00-05:00",
    "opponent": "Huntington",
    "title": "at Huntington",
    "kind": "Away",
    "event": "",
    "note": "",
    "venue": "Huntington High School Gymnasium",
    "address": "1 Highlander Way, Huntington, WV 25701"
  },
  {
    "id": "2027-01-15-12",
    "date": "2027-01-15",
    "startTime": "2027-01-15T19:00:00-05:00",
    "opponent": "George Washington",
    "title": "vs George Washington",
    "kind": "Home",
    "event": "",
    "note": "",
    "venue": "Capital High School Gymnasium",
    "address": "1500 Greenbrier Street, Charleston, WV 25311"
  },
  {
    "id": "2027-01-19-13",
    "date": "2027-01-19",
    "startTime": "2027-01-19T19:00:00-05:00",
    "opponent": "South Charleston",
    "title": "at South Charleston",
    "kind": "Away",
    "event": "",
    "note": "",
    "venue": "South Charleston High School Gymnasium",
    "address": "1 Eagle Way, South Charleston, WV 25309"
  },
  {
    "id": "2027-01-21-14",
    "date": "2027-01-21",
    "startTime": "2027-01-21T19:00:00-05:00",
    "opponent": "Woodrow Wilson",
    "title": "vs Woodrow Wilson",
    "kind": "Home",
    "event": "",
    "note": "",
    "venue": "Capital High School Gymnasium",
    "address": "1500 Greenbrier Street, Charleston, WV 25311"
  },
  {
    "id": "2027-01-26-15",
    "date": "2027-01-26",
    "startTime": "2027-01-26T19:00:00-05:00",
    "opponent": "Herbert Hoover",
    "title": "vs Herbert Hoover",
    "kind": "Home",
    "event": "",
    "note": "",
    "venue": "Capital High School Gymnasium",
    "address": "1500 Greenbrier Street, Charleston, WV 25311"
  },
  {
    "id": "2027-01-27-16",
    "date": "2027-01-27",
    "startTime": "2027-01-27T19:00:00-05:00",
    "opponent": "Hurricane",
    "title": "vs Hurricane",
    "kind": "Home",
    "event": "",
    "note": "",
    "venue": "Capital High School Gymnasium",
    "address": "1500 Greenbrier Street, Charleston, WV 25311"
  },
  {
    "id": "2027-01-29-17",
    "date": "2027-01-29",
    "startTime": "2027-01-29T19:00:00-05:00",
    "opponent": "Riverside",
    "title": "vs Riverside",
    "kind": "Home",
    "event": "",
    "note": "",
    "venue": "Capital High School Gymnasium",
    "address": "1500 Greenbrier Street, Charleston, WV 25311"
  },
  {
    "id": "2027-02-02-18",
    "date": "2027-02-02",
    "startTime": "2027-02-02T19:00:00-05:00",
    "opponent": "Spring Valley",
    "title": "at Spring Valley",
    "kind": "Away",
    "event": "",
    "note": "",
    "venue": "Spring Valley High School Gymnasium",
    "address": "1 Timberwolf Drive, Huntington, WV 25704"
  },
  {
    "id": "2027-02-04-19",
    "date": "2027-02-04",
    "startTime": "2027-02-04T19:00:00-05:00",
    "opponent": "St. Albans",
    "title": "at St. Albans",
    "kind": "Away",
    "event": "",
    "note": "",
    "venue": "St. Albans High School Gymnasium",
    "address": "2100 Kanawha Terrace, St. Albans, WV 25177"
  },
  {
    "id": "2027-02-06-20",
    "date": "2027-02-06",
    "startTime": "2027-02-06T15:30:00-05:00",
    "opponent": "Nicholas County",
    "title": "at Nicholas County",
    "kind": "Away",
    "event": "",
    "note": "",
    "venue": "Nicholas County High School Gymnasium",
    "address": "30 Grizzly Road, Summersville, WV 26651"
  },
  {
    "id": "2027-02-09-21",
    "date": "2027-02-09",
    "startTime": "2027-02-09T19:00:00-05:00",
    "opponent": "Cabell Midland",
    "title": "at Cabell Midland",
    "kind": "Away",
    "event": "",
    "note": "",
    "venue": "Cabell Midland High School Gymnasium",
    "address": "11315 U.S. Route 60, Ona, WV 25545"
  },
  {
    "id": "2027-02-17-22",
    "date": "2027-02-17",
    "startTime": "2027-02-17T19:00:00-05:00",
    "opponent": "Ripley",
    "title": "vs Ripley",
    "kind": "Home",
    "event": "",
    "note": "Senior Night",
    "venue": "Capital High School Gymnasium",
    "address": "1500 Greenbrier Street, Charleston, WV 25311"
  }
];

(() => {
  const containers = [...document.querySelectorAll('[data-basketball-schedule]')];
  window.KahsiGameStats?.renderSeason(window.KAHSI_BASKETBALL_SCHEDULE);
  if (!containers.length) return;
  const fixtures = [...window.KAHSI_BASKETBALL_SCHEDULE].sort((a,b) => a.date.localeCompare(b.date));
  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const formatDay = (date, options) => new Date(`${date}T12:00:00-05:00`).toLocaleDateString('en-US', {timeZone:'America/New_York',...options});
  const timeText = game => game.startTime ? new Date(game.startTime).toLocaleTimeString('en-US', {hour:'numeric',minute:'2-digit',timeZone:'America/New_York'}) + ' ET' : 'Time TBA';
  function easternDay(now) {
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(now)).map(p=>[p.type,p.value]));
    return `${parts.year}-${parts.month}-${parts.day}`;
  }
  const isFinal = game => game.status === 'final';
  const isCanceled = game => game.status === 'canceled';
  const isUpcoming = (game,now) => !isFinal(game) && !isCanceled(game) && (game.startTime ? Date.parse(game.startTime)>now : game.date>=easternDay(now));
  const dialog = document.createElement('dialog');
  dialog.className='highlights-dialog schedule-dialog';
  dialog.setAttribute('aria-labelledby','schedule-dialog-title');
  document.body.append(dialog);
  let activeGameId;
  let stopAttendance;
  let calendarURL;
  const confirmedTime = game => Boolean(game.startTime && Number.isFinite(Date.parse(game.startTime)));
  const eventAccent = game => game.kind==='Exhibition' && /Canada/i.test(game.event) ? 'canada' : /Hope Gas/i.test(game.event) ? 'hope-gas' : /Battle for the Armory/i.test(game.event) ? 'armory' : 'royal';
  const opponentName = game => game.opponent==='To Be Determined' ? 'Opponent TBA' : game.opponent;
  const separator = game => game.kind==='Away' ? 'AT' : 'VS';
  function calendarFile(game) {
    if (isFinal(game) || isCanceled(game) || !confirmedTime(game)) return null;
    const local = Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(new Date(game.startTime)).map(p=>[p.type,p.value]));
    const stamp = new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z');
    const escapeICS = value => String(value).replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');
    const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//KahsiMorgan.com//Basketball Schedule//EN','CALSCALE:GREGORIAN',
      'BEGIN:VTIMEZONE','TZID:America/New_York','X-LIC-LOCATION:America/New_York',
      'BEGIN:DAYLIGHT','TZOFFSETFROM:-0500','TZOFFSETTO:-0400','TZNAME:EDT','DTSTART:19700308T020000','RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU','END:DAYLIGHT',
      'BEGIN:STANDARD','TZOFFSETFROM:-0400','TZOFFSETTO:-0500','TZNAME:EST','DTSTART:19701101T020000','RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU','END:STANDARD','END:VTIMEZONE',
      'BEGIN:VEVENT',`UID:${game.id}@kahsimorgan.com`,`DTSTAMP:${stamp}`,
      `DTSTART;TZID=America/New_York:${local.year}${local.month}${local.day}T${local.hour}${local.minute}${local.second}`,
      `SUMMARY:${escapeICS(game.kind==='Exhibition'?game.title:'Capital '+game.title)}`,
      `LOCATION:${escapeICS([game.venue,game.address].filter(Boolean).join(', '))}`,
      `DESCRIPTION:${escapeICS([game.kind,game.event,game.note,'Kahsi Morgan - Capital High School basketball'].filter(Boolean).join(' · '))}`,
      'URL:https://kahsimorgan.com/basketball-schedule','END:VEVENT','END:VCALENDAR'];
    // Fold by UTF-8 octets, as required by iCalendar; no unconfirmed end time is invented.
    return lines.map(line=>{
      const chunks=[]; let chunk='', bytes=0;
      for (const char of line) {
        const size=new TextEncoder().encode(char).length;
        if (bytes+size>75) { chunks.push(chunk); chunk=' '; bytes=1; }
        chunk+=char; bytes+=size;
      }
      chunks.push(chunk); return chunks.join('\r\n');
    }).join('\r\n')+'\r\n';
  }
  function showGame(game) {
    stopAttendance?.();
    activeGameId=game.id;
    if (calendarURL) { URL.revokeObjectURL(calendarURL); calendarURL=null; }
    dialog.dataset.eventAccent=eventAccent(game);
    dialog.dataset.gameKind=game.kind.toLowerCase();
    const hasTime=confirmedTime(game);
    const completed=isFinal(game);
    const canceled=isCanceled(game);
    const result=window.KahsiGameStats?.result(game);
    const destination=game.address?encodeURIComponent(`${game.venue}, ${game.address}`):null;
    const maps=game.address?[
      ['Google Maps','google-maps',`https://www.google.com/maps/dir/?api=1&destination=${destination}&travelmode=driving`],
      ['Apple Maps','apple',`https://maps.apple.com/?daddr=${destination}&dirflg=d`],
      ['Waze','waze',`https://www.waze.com/ul?q=${encodeURIComponent(game.address)}&navigate=yes`]
    ]:[];
    const matchup=game.kind==='Exhibition'
      ? `<p class="game-capital-label">Capital High School</p><h2 id="schedule-dialog-title" class="game-special-title">${escapeHTML(game.title)}</h2>`
      : `<h2 id="schedule-dialog-title" class="game-matchup" aria-label="Capital High School ${separator(game).toLowerCase()} ${escapeHTML(opponentName(game))}"><span class="game-team"><span class="game-team-name">Capital</span></span><span class="game-versus">${separator(game)}</span><span class="game-team"><span class="game-team-name">${escapeHTML(opponentName(game))}</span></span></h2>`;
    if (hasTime && !completed && !canceled) calendarURL=URL.createObjectURL(new Blob([calendarFile(game)],{type:'text/calendar;charset=utf-8'}));
    dialog.innerHTML=`
      <div class="game-modal-topbar"><span class="game-season-label">2026–27 Basketball</span><span class="game-location-badge">${escapeHTML(game.kind)}</span><button type="button" class="schedule-close" aria-label="Close game details">×</button></div>
      <header class="game-card-header">${matchup}${completed?`<div class="game-final-score"><span class="game-final-label">Final</span>${result?`<span class="game-outcome result-${result.outcome.toLowerCase()}">${result.outcome}</span><strong>${result.capital} <span aria-hidden="true">–</span> ${result.opponent}</strong><span class="sr-only">Capital ${result.capital}, ${escapeHTML(game.opponent)} ${result.opponent}</span>`:'<strong>Score pending</strong>'}</div>`:''}</header>
      <div class="game-card-body">
        <div class="game-date-panel"><p class="game-when"><time datetime="${escapeHTML(game.date)}">${escapeHTML(formatDay(game.date,{weekday:'short',month:'short',day:'numeric',year:'numeric'}))}</time><span class="game-tipoff">${canceled?'<span class="schedule-canceled-stamp">Canceled</span>':hasTime?escapeHTML(timeText(game)):'Tip-off TBA'}</span></p>
        ${canceled?'<p class="game-time-note">This game has been canceled.</p>':!hasTime?'<p class="game-time-note">Game time will be added once confirmed.</p>':''}</div>
        ${!completed && !canceled?`<section class="game-rsvp" aria-label="Game attendance"><p class="game-rsvp-heading">Coming to the game?</p><button class="game-rsvp-button" type="button" aria-pressed="false" disabled>🙌 I’m Going</button><p class="game-rsvp-count" aria-live="polite" aria-atomic="true">Loading attendance…</p><p class="game-rsvp-status" role="status"></p></section>`:''}
        ${completed?window.KahsiGameStats?.gameDetails(game) || '':''}
        ${game.event && game.kind!=='Exhibition' || game.note?`<div class="game-event-tags" data-event-accent="${eventAccent(game)}">${game.event && game.kind!=='Exhibition'?`<span>${escapeHTML(game.event)}</span>`:''}${game.note?`<span>${escapeHTML(game.note)}</span>`:''}</div>`:''}
        ${game.venue?`<div class="game-venue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg><div><strong>${escapeHTML(game.venue)}</strong><address>${escapeHTML(game.address)}</address></div></div>`:'<p class="game-no-venue">No address or directions are listed for this exhibition.</p>'}
        <div class="game-controls">
          ${hasTime && !completed && !canceled?`<a class="game-calendar" href="${calendarURL}" download="capital-${escapeHTML(game.id)}.ics">Add to Calendar <span aria-hidden="true">＋</span></a>`:''}
          ${maps.length?`<p class="game-directions-label" id="game-directions-label">Open directions in:</p><div id="game-map-options" class="schedule-map-links" role="group" aria-labelledby="game-directions-label">${maps.map(([name,icon,url])=>`<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer" aria-label="Get directions with ${name} (opens in a new tab)"><img src="assets/maps/${icon}.svg" alt="" width="24" height="28"><span>${name}</span></a>`).join('')}</div>`:''}
        </div>
        <p class="game-timezone">All times Eastern</p>
        ${completed?'<button type="button" class="game-back-schedule">Back to schedule</button>':''}
      </div>`;
    dialog.querySelector('.schedule-close').addEventListener('click',()=>dialog.close());
    dialog.querySelector('.game-back-schedule')?.addEventListener('click',()=>dialog.close());
    dialog.showModal();
    document.body.classList.add('schedule-dialog-open');
    dialog.querySelector('.schedule-close').focus();
    stopAttendance = !completed && !canceled ? window.KahsiAttendance?.attach(dialog, game.id) : null;
  }
  function render() {
    // Keep the dialog and its originating keyboard focus stable during minute updates.
    if (dialog.open) return;
    const now=Date.now();
    containers.forEach(container=>{
      const upcoming=container.dataset.basketballSchedule==='upcoming';
      const games=upcoming?fixtures.filter(game=>isUpcoming(game,now)).slice(0,5):fixtures;
      let month='';
      container.innerHTML=games.length?games.map(game=>{
        const group=game.date.slice(0,7);
        const heading=!upcoming && month!==group?`<h3 class="schedule-month">${escapeHTML(formatDay(game.date,{month:'long',year:'numeric'}))}</h3>`:'';
        month=group;
        const completed=isFinal(game);
    const canceled=isCanceled(game);
        const result=window.KahsiGameStats?.result(game);
        return `${heading}<button type="button" class="event-card schedule-game upcoming-game" data-event-accent="${eventAccent(game)}" data-game-kind="${game.kind.toLowerCase()}" data-game-id="${escapeHTML(game.id)}" data-game-status="${canceled?'canceled':completed?'final':'scheduled'}" aria-haspopup="dialog" aria-label="${escapeHTML(formatDay(game.date,{month:'long',day:'numeric'})+', '+game.title+', '+(canceled ? 'Canceled. View game details' : completed ? (result?.label || 'Final')+'. View game stats' : timeText(game)+'. View game details and directions'))}">
          <time class="upcoming-date" datetime="${escapeHTML(game.date)}"><span>${escapeHTML(formatDay(game.date,{month:'short'}))}</span><b>${escapeHTML(formatDay(game.date,{day:'numeric'}))}</b><span>${escapeHTML(formatDay(game.date,{weekday:'short'}))}</span></time>
          <span class="upcoming-copy"><span class="upcoming-kicker">2026–27 Basketball <span class="upcoming-badge">${escapeHTML(game.kind)}</span></span>
          <strong>${game.kind==='Exhibition'?escapeHTML(game.title):`<em>${separator(game)}</em> ${escapeHTML(opponentName(game))}`}</strong>
          ${game.event && game.kind!=='Exhibition'?`<span class="upcoming-event">${escapeHTML(game.event)}</span>`:''}
          ${game.note?`<span class="upcoming-event">${escapeHTML(game.note)}</span>`:''}
          <span class="upcoming-footer"><span>${canceled?'<span class="schedule-canceled-stamp">Canceled</span>':completed?`<span class="schedule-result result-${result?.outcome.toLowerCase() || 'pending'}">${result?.label || 'Final · Score pending'}</span>`:confirmedTime(game)?escapeHTML(timeText(game)):'Tip-off TBA'}</span><span>${completed?'View Game Stats':'Game details'} <span aria-hidden="true">›</span></span></span></span>
        </button>`;
      }).join(''):'<div class="schedule-empty"><h3>No upcoming games scheduled.</h3><p>Check back for new games.</p></div>';
    });
  }
  containers.forEach(container=>container.addEventListener('click',event=>{
    const button=event.target.closest('[data-game-id]');
    if (!button) return;
    const game=fixtures.find(game=>game.id===button.dataset.gameId);
    if (game) showGame(game);
  }));
  dialog.addEventListener('click',event=>{
    if (event.target!==dialog) return;
    const r=dialog.getBoundingClientRect();
    if (event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom) dialog.close();
  });
  // Native modal inertness plus an explicit Tab wrap keeps keyboard focus in the card.
  dialog.addEventListener('keydown',event=>{
    if (event.key!=='Tab') return;
    const controls=[...dialog.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')].filter(el=>el.getClientRects().length && !el.closest('[hidden]'));
    const first=controls[0],last=controls[controls.length-1];
    if (event.shiftKey && document.activeElement===first) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && document.activeElement===last) { event.preventDefault(); first?.focus(); }
  });
  dialog.addEventListener('close',()=>{
    dialog.querySelector('video')?.pause?.();
    dialog.querySelector('[data-game-youtube]')?.removeAttribute?.('src');
    stopAttendance?.();
    stopAttendance = null;
    if (calendarURL) { URL.revokeObjectURL(calendarURL); calendarURL=null; }
    document.body.classList.remove('schedule-dialog-open');
    render();
    (document.querySelector(`[data-game-id="${activeGameId}"]`) || containers[0].querySelector('.schedule-game'))?.focus({preventScroll:true});
  });
  render();
  window.setInterval(render,60000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)render();});
})();
