(() => {
  const events = [
    {
      title: "vs Cabell Midland",
      sport: "soccer",
      opponent: "Cabell Midland",
      details: "8:15 PM @ Capital High School",
      date: "2026-10-08T20:15:00-04:00"
    },
    {
      title: "vs Nicholas County",
      sport: "soccer",
      opponent: "Nicholas County",
      details: "1:00 PM @ Capital High School",
      date: "2026-10-10T13:00:00-04:00"
    },
    {
      title: "vs PikeView",
      sport: "soccer",
      opponent: "PikeView",
      details: "8:00 PM @ Capital High School",
      date: "2026-10-13T20:00:00-04:00"
    },
    {
      title: "vs Charleston Catholic",
      sport: "soccer",
      opponent: "Charleston Catholic",
      details: "1:00 PM @ Capital High School",
      date: "2026-10-17T13:00:00-04:00"
    },
    {
      title: "at Princeton Tigers",
      sport: "soccer",
      opponent: "Princeton Tigers",
      details: "7:00 PM @ Princeton (Away)",
      date: "2026-10-20T19:00:00-04:00"
    }
  ];

  // The schedule and countdown share the basketball fixtures from basketball-schedule.js.
  const basketballEvents = window.KAHSI_BASKETBALL_SCHEDULE || [];
  // Dates without confirmed tip-off times must never create a midnight countdown.
  basketballEvents.filter(event => !['final','canceled'].includes(event.status) && event.startTime && Number.isFinite(Date.parse(event.startTime)))
    .forEach(event => events.push({ ...event, date: event.startTime, details: `${event.kind} · ${event.venue || event.event}`, sport: "basketball" }));
  events.sort((a, b) => new Date(a.date) - new Date(b.date));
  const firstBasketballEvent = events.find((event) => event.sport === "basketball");
  const countdownLeadTime = 14 * 24 * 60 * 60 * 1000;

  const showtimeDuration = 90 * 60 * 1000;
  const section = document.querySelector(".countdown-section");
  const title = document.querySelector("[data-next-event-title]");
  const details = document.querySelector("[data-next-event-details]");
  const days = document.querySelector("[data-countdown-days]");
  const hours = document.querySelector("[data-countdown-hours]");
  const minutes = document.querySelector("[data-countdown-minutes]");
  const seconds = document.querySelector("[data-countdown-seconds]");

  if (!title || !details || !days || !hours || !minutes || !seconds) {
    return;
  }

  const format = (value) => String(Math.max(0, value)).padStart(2, "0");

  const setClock = (dayCount, hourCount, minuteCount, secondCount) => {
    days.textContent = format(dayCount);
    hours.textContent = format(hourCount);
    minutes.textContent = format(minuteCount);
    seconds.textContent = format(secondCount);
  };

  const loadingPanel = document.querySelector("[data-season-loading]");
  const clock = document.querySelector(".countdown-clock");
  const info = document.querySelector(".countdown-info");
  const loadingStatus = document.querySelector("[data-season-status]");

  const setLoading = (loading) => {
    section?.classList.toggle("is-season-loading", loading);
    section?.setAttribute("aria-label", loading ? "Basketball season preview" : "Next game countdown");
    if (loadingPanel) loadingPanel.hidden = !loading;
    if (clock) clock.hidden = loading;
    if (info) info.hidden = loading;
  };

  const updateCountdown = () => {
    const now = Date.now();
    const activeEvent = events.find((event) => {
      const eventTime = new Date(event.date).getTime();
      return eventTime <= now && now < eventTime + showtimeDuration;
    });

    if (activeEvent) {
      setLoading(false);
      section?.classList.add("is-showtime");
      title.textContent = activeEvent.title;
      details.textContent = activeEvent.details;
      setClock(0, 0, 0, 0);
      return;
    }

    section?.classList.remove("is-showtime");

    const nextEvent = events.find((event) => new Date(event.date).getTime() > now);

    // Once the season begins, keep counting down to subsequent games.
    const waitingForBasketball = !firstBasketballEvent ||
      now < new Date(firstBasketballEvent.date).getTime() - countdownLeadTime;
    if (waitingForBasketball && (!nextEvent || nextEvent.sport === "basketball")) {
      setLoading(true);
      if (loadingStatus) {
        loadingStatus.textContent = firstBasketballEvent
          ? "Schedule set. Countdown begins 14 days before tip-off."
          : basketballEvents.length ? "Schedule posted. Tip-off times TBA." : "Schedule coming soon.";
      }
      setClock(0, 0, 0, 0);
      return;
    }

    setLoading(false);
    if (!nextEvent) {
      title.textContent = "Schedule Complete";
      details.textContent = "New events will be posted soon.";
      setClock(0, 0, 0, 0);
      return;
    }

    const distance = new Date(nextEvent.date).getTime() - now;
    const totalSeconds = Math.max(0, Math.floor(distance / 1000));
    const dayCount = Math.floor(totalSeconds / 86400);
    const hourCount = Math.floor((totalSeconds % 86400) / 3600);
    const minuteCount = Math.floor((totalSeconds % 3600) / 60);
    const secondCount = totalSeconds % 60;

    title.textContent = nextEvent.title;
    details.textContent = nextEvent.details;
    setClock(dayCount, hourCount, minuteCount, secondCount);
  };

  updateCountdown();
  window.setInterval(updateCountdown, 1000);
})();
