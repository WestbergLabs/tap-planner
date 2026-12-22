// Both functions in this file are inlined into a <head> script by
// app/layout.tsx so the look is set before first paint, which means each one
// must stay self-contained: no imports, no outer variables.

// Season key for <html data-season>.
export function seasonKey(date: Date): string {
  // Checked in order, first match wins. Ranges are inclusive and written MMDD.
  // Holidays come first so they override the calendar season underneath.
  const windows: [number, number, string][] = [
    [308, 317, "stpatricks"],
    [628, 704, "july4"],
    [916, 1003, "oktoberfest"],
    [1015, 1031, "halloween"],
    [1210, 1226, "christmas"],
    [320, 620, "spring"],
    [621, 921, "summer"],
    [922, 1220, "fall"],
  ];
  // "?season=halloween" previews any palette. Winter is what is left of the
  // year (Dec 21 to Mar 19), so it has no window of its own.
  const wanted =
    typeof location === "undefined"
      ? null
      : new URLSearchParams(location.search).get("season");
  if (wanted === "winter" || windows.some((w) => w[2] === wanted)) {
    return wanted as string;
  }

  const mmdd = (date.getMonth() + 1) * 100 + date.getDate();
  const hit = windows.find((w) => mmdd >= w[0] && mmdd <= w[1]);
  return hit ? hit[2] : "winter";
}

// Random wallpaper layout, rolled once per page load. Layer 1 sits top left and
// layer 2 bottom right. A flipped layer is mirrored and anchored to the opposite
// edge, so it lands in the same corner with its picture turned around.
export function randomLayout(style: {
  setProperty(name: string, value: string): void;
}): void {
  [1, 2].forEach((n) => {
    const flipX = Math.random() < 0.5;
    const flipY = Math.random() < 0.5;
    const first = n === 1;
    style.setProperty(`--f${n}x`, flipX ? "-1" : "1");
    style.setProperty(`--f${n}y`, flipY ? "-1" : "1");
    style.setProperty(`--a${n}x`, first !== flipX ? "left" : "right");
    style.setProperty(`--a${n}y`, first !== flipY ? "top" : "bottom");
    style.setProperty(`--s${n}`, `${Math.round(Math.random() * 280 - 80)}px`);
  });
}
