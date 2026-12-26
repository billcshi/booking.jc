import test from "node:test";
import assert from "node:assert/strict";
import { calendarClock, installationZone, localDay, validZone } from "../scripts/time-zone.mjs";

const west = "America/Los_Angeles";
const east = "America/New_York";
test("home overrides installation, trips inherit unless explicitly set", () => {
  const instant = new Date("2025-01-01T06:30:00Z");
  const stays = [
    { id: 1, time_zone: west },
    { id: 2, starts_on: "2024-12-30", time_zone: null },
    { id: 3, starts_on: "2024-12-30", time_zone: east },
  ];
  assert.deepEqual(calendarClock(stays, "UTC", instant).days,
    { 1: "2024-12-31", 2: "2024-12-31", 3: "2025-01-01" });
  assert.equal(calendarClock([{ id: 4 }], west, instant).days[4], "2024-12-31");
});
test("midnight follows daylight saving, not a fixed offset", () => {
  for (const [month, hour] of [["01", "08"], ["07", "07"]]) {
    const day = `2025-${month}-02`;
    const midnight = Date.parse(`${day}T${hour}:00:00Z`);
    assert.equal(localDay(west, new Date(midnight - 1)), `2025-${month}-01`);
    assert.equal(localDay(west, new Date(midnight)), day);
  }
});
test("installation uses environment or local zone and rejects invalid input", () => {
  assert.equal(installationZone(""), Intl.DateTimeFormat().resolvedOptions().timeZone);
  assert.equal(installationZone(east), east);
  for (const bad of ["Mars/Nowhere", "+05:00", "UTC\nX=1"]) {
    assert.equal(validZone(bad), false);
    assert.throws(() => installationZone(bad));
  }
});
