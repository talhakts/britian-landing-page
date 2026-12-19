export type Light = "dawn" | "day" | "dusk" | "night";

/**
 * How light is it in the middle of Britain (54.5N, 2W) right now?
 *
 * Works from the sun's altitude, so midsummer evenings stay light and
 * December afternoons don't. Keep this function self-contained: it is also
 * stringified into an inline script that runs before first paint.
 */
export function lightInBritain(now: Date): Light {
  const rad = Math.PI / 180;
  const start = Date.UTC(now.getUTCFullYear(), 0, 0);
  const day = (now.getTime() - start) / 86400000;
  const hours = now.getUTCHours() + now.getUTCMinutes() / 60;

  const b = (2 * Math.PI * (day - 81)) / 364;
  const equationOfTime = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
  const solarTime = hours + equationOfTime / 60 - 2 / 15;

  const declination = -23.44 * Math.cos(((2 * Math.PI) / 365) * (day + 10)) * rad;
  const latitude = 54.5 * rad;
  const hourAngle = (solarTime - 12) * 15 * rad;
  const altitude =
    Math.asin(
      Math.sin(latitude) * Math.sin(declination) +
        Math.cos(latitude) * Math.cos(declination) * Math.cos(hourAngle),
    ) / rad;

  if (altitude > 5) return "day";
  if (altitude < -6) return "night";
  return solarTime < 12 ? "dawn" : "dusk";
}

export const DAYLIGHT_SCRIPT = `try{document.documentElement.dataset.light=(${lightInBritain.toString()})(new Date())}catch(e){}`;
