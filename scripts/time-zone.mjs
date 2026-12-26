export function validZone(zone) {
  if (typeof zone !== "string" || !/^[A-Za-z][A-Za-z0-9_+/-]{0,99}$/.test(zone)) return false;
  try {
    new Intl.DateTimeFormat("en", { timeZone: zone });
    return true;
  } catch {
    return false;
  }
}

export function installationZone(configured = process.env.APP_TIME_ZONE) {
  if (configured && !validZone(configured)) throw new Error("Invalid APP_TIME_ZONE");
  return configured || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
}

export function localDay(timeZone, instant = new Date()) {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone, year: "numeric", month: "2-digit", day: "2-digit",
  }).format(instant);
}

export function calendarClock(stays, fallback, instant = new Date()) {
  const home = stays.find(s => !s.starts_on && !s.ends_on);
  const defaultZone = home?.time_zone || fallback;
  /** @type {Record<number, string>} */
  const days = {};
  for (const stay of stays) {
    days[stay.id] = localDay(stay.time_zone || defaultZone, instant);
  }
  return { defaultZone, days };
}
