"use client";

import { useEffect, useState } from "react";
import { lightInBritain, type Light } from "@/lib/daylight";
import styles from "./LightNote.module.css";

const REMARK: Record<Light, string> = {
  dawn: "The sun's only just getting up.",
  day: "Daylight, such as it is.",
  dusk: "The light's going.",
  night: "It's dark out, so the lamps are on.",
};

function timeInBritain(now: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
    .format(now)
    .replace(" ", "")
    .replace(":", ".");
}

/** Says what time it is in Britain, and lets you see the poster in the other light. */
export function LightNote() {
  const [now, setNow] = useState<Date | null>(null);
  const [chosen, setChosen] = useState<Light | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const timer = setInterval(tick, 20000);
    return () => clearInterval(timer);
  }, []);

  const actual = now ? lightInBritain(now) : null;
  const shown = chosen ?? actual;

  useEffect(() => {
    if (shown) document.documentElement.dataset.light = shown;
  }, [shown]);

  if (!now || !actual || !shown) return <div className={styles.note} />;

  const other: Light = shown === "night" ? "day" : "night";
  return (
    <div className={styles.note}>
      <p>
        <strong>{timeInBritain(now)} in Britain.</strong> {REMARK[actual]}
      </p>
      <button type="button" onClick={() => setChosen(other === actual ? null : other)}>
        {other === "night" ? "See it at night" : "See it in daylight"}
      </button>
    </div>
  );
}
