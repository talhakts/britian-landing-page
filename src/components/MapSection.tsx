"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { GB_PATH, NEIGHBOURS_PATH } from "@/data/coast";
import { clock, FILMS, filmUrl, type Film, type Place } from "@/data/films";
import { gridRef, squareLetters } from "@/lib/grid";
import styles from "./MapSection.module.css";

/* The map is drawn in kilometres on the National Grid. */
const OFFSET = 130;
const W = 830;
const H = 1240;

interface Pin {
  key: string;
  film: Film;
  place: Place;
  x: number;
  y: number;
}

const MAPPED = FILMS.filter((film) => film.places.length > 0);
const PINS: Pin[] = MAPPED.flatMap((film) =>
  film.places.map((place) => ({
    key: `${film.id}-${place.name}`,
    film,
    place,
    x: place.e / 1000 + OFFSET,
    y: H - place.n / 1000,
  })),
);
const PLACE_COUNT = new Set(PINS.map((pin) => pin.place.name)).size;

const SQUARES = Array.from({ length: 7 * 13 }, (_, i) => ({ e: i % 7, n: Math.floor(i / 7) }));

interface View {
  scale: number;
  x: number;
  y: number;
}
const WHOLE: View = { scale: 1, x: 0, y: 0 };

function viewFor(pins: Pin[]): View {
  const xs = pins.map((pin) => pin.x);
  const ys = pins.map((pin) => pin.y);
  const [left, right] = [Math.min(...xs), Math.max(...xs)];
  const [top, bottom] = [Math.min(...ys), Math.max(...ys)];
  const scale = Math.max(1, Math.min(5.5, W / (right - left + 110), H / (bottom - top + 110)));
  const clamp = (v: number, size: number) => Math.min(0, Math.max(size - size * scale, v));
  return {
    scale,
    x: clamp(W / 2 - ((left + right) / 2) * scale, W),
    y: clamp(H / 2 - ((top + bottom) / 2) * scale, H),
  };
}

type Side = "right" | "left" | "top" | "bottom";

/** Greedy label placement, so close neighbours don't print over each other. */
function placeLabels(pins: Pin[], view: View, sheetWidth: number): Map<string, Side> {
  const unit = W / sheetWidth; // map units per CSS pixel
  const dot = 10 * unit;
  const gap = 16 * unit;
  const half = 13 * unit;
  const boxes = pins.map((pin) => {
    const x = pin.x * view.scale + view.x;
    const y = pin.y * view.scale + view.y;
    return [x - dot, y - dot, x + dot, y + dot];
  });
  const sides = new Map<string, Side>();
  for (const pin of pins) {
    const x = pin.x * view.scale + view.x;
    const y = pin.y * view.scale + view.y;
    const w = (pin.place.name.length * 8.4 + 14) * unit;
    const options: [Side, number[]][] = [
      ["right", [x + gap, y - half, x + gap + w, y + half]],
      ["left", [x - gap - w, y - half, x - gap, y + half]],
      ["top", [x - w / 2, y - gap - 2 * half, x + w / 2, y - gap]],
      ["bottom", [x - w / 2, y + gap, x + w / 2, y + gap + 2 * half]],
    ];
    const overlap = (b: number[]) =>
      boxes.reduce(
        (sum, o) =>
          sum +
          Math.max(0, Math.min(b[2], o[2]) - Math.max(b[0], o[0])) *
            Math.max(0, Math.min(b[3], o[3]) - Math.max(b[1], o[1])),
        0,
      ) + (b[0] < 0 || b[2] > W || b[1] < 0 || b[3] > H ? 1e6 : 0);
    const best = options.reduce((a, b) => (overlap(b[1]) < overlap(a[1]) ? b : a));
    sides.set(pin.key, best[0]);
    boxes.push(best[1]);
  }
  return sides;
}

/** The 100 km squares, lettered the way the Ordnance Survey letters them. */
function Grid({ className, scale }: { className: string; scale: number }) {
  return (
    <g className={className} style={{ fontSize: 15 / scale ** 0.75 }}>
      {SQUARES.map(({ e, n }) => (
        <g key={`${e}-${n}`} transform={`translate(${e * 100 + OFFSET} ${H - (n + 1) * 100})`}>
          <rect width="100" height="100" />
          <text x={6 / scale ** 0.75} y={19 / scale ** 0.75}>
            {squareLetters(e, n)}
          </text>
        </g>
      ))}
    </g>
  );
}

export function MapSection() {
  const [filmId, setFilmId] = useState<string | null>(null);
  const [pinKey, setPinKey] = useState<string | null>(null);
  const [hoverKey, setHoverKey] = useState<string | null>(null);
  const [sheetWidth, setSheetWidth] = useState(520);
  const sheet = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sheet.current) return;
    const observer = new ResizeObserver(([entry]) => setSheetWidth(entry.contentRect.width || 520));
    observer.observe(sheet.current);
    return () => observer.disconnect();
  }, []);

  const filmPins = useMemo(() => PINS.filter((pin) => pin.film.id === filmId), [filmId]);
  const view = useMemo(() => (filmPins.length ? viewFor(filmPins) : WHOLE), [filmPins]);
  const sides = useMemo(() => placeLabels(filmPins, view, sheetWidth), [filmPins, view, sheetWidth]);

  const shown = PINS.find((pin) => pin.key === (hoverKey ?? pinKey)) ?? null;

  function chooseFilm(id: string | null) {
    setFilmId(id);
    setPinKey(null);
    setHoverKey(null);
  }

  /** Pins sit close together in the coalfields, so use whichever is nearest. */
  function nearest(event: React.MouseEvent): Pin | null {
    const box = sheet.current?.getBoundingClientRect();
    if (!box) return null;
    const unit = box.width / W;
    let best: Pin | null = null;
    let distance = 34;
    for (const pin of filmPins.length ? filmPins : PINS) {
      const dx = (pin.x * view.scale + view.x) * unit - (event.clientX - box.left);
      const dy = (pin.y * view.scale + view.y) * unit - (event.clientY - box.top);
      const d = Math.hypot(dx, dy);
      if (d < distance) {
        distance = d;
        best = pin;
      }
    }
    return best;
  }

  const transform = `translate(${view.x}px, ${view.y}px) scale(${view.scale})`;

  return (
    <section id="map" className={`on-dark ${styles.section}`} aria-labelledby="map-title">
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.mapColumn}>
          <div
            id="sheet"
            ref={sheet}
            className={styles.sheet}
            data-near={hoverKey ? "" : undefined}
            onMouseMove={(event) => setHoverKey(nearest(event)?.key ?? null)}
            onMouseLeave={() => setHoverKey(null)}
            onClick={(event) => {
              const pin = nearest(event);
              if (pin) setPinKey(pin.key);
            }}
          >
            <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Map of Great Britain on the National Grid">
              <g className={styles.land} style={{ transform }}>
                <path d={NEIGHBOURS_PATH} transform={`translate(${OFFSET} 0)`} className={styles.neighbours} />
                <Grid className={styles.seaGrid} scale={view.scale} />
                <path d={GB_PATH} transform={`translate(${OFFSET} 0)`} className={styles.gb} />
                <Grid className={styles.landGrid} scale={view.scale} />
              </g>
            </svg>

            {PINS.map((pin) => {
              const active = pin.film.id === filmId;
              const picked = pin.key === shown?.key;
              return (
                <span
                  key={pin.key}
                  aria-hidden="true"
                  className={styles.pin}
                  data-state={picked ? "picked" : active ? "active" : filmId ? "faded" : "rest"}
                  data-side={sides.get(pin.key) ?? (pin.x > W * 0.62 ? "left" : "right")}
                  style={{
                    left: `${((pin.x * view.scale + view.x) / W) * 100}%`,
                    top: `${((pin.y * view.scale + view.y) / H) * 100}%`,
                  }}
                >
                  {active || picked ? <span className={styles.pinName}>{pin.place.name}</span> : null}
                </span>
              );
            })}
          </div>

          <div className={styles.caption} aria-live="polite">
            {shown ? (
              <>
                <p>
                  <strong>
                    {shown.place.name}, {shown.place.area}
                  </strong>
                  <span className={styles.ref}>{gridRef(shown.place.e, shown.place.n)}</span>
                </p>
                <a href={filmUrl(shown.film.id, shown.place.at)} target="_blank" rel="noopener">
                  {shown.film.short}, from {clock(shown.place.at)}
                </a>
              </>
            ) : (
              <p>Press a pin to see where it is and which film it&rsquo;s in.</p>
            )}
          </div>
          {filmId ? (
            <button type="button" className={styles.reset} onClick={() => chooseFilm(null)}>
              Show all of Britain
            </button>
          ) : null}
        </div>

        <div className={styles.index}>
          <h2 id="map-title">{PLACE_COUNT} places, most of them not on the tea towel</h2>
          <p className={styles.lede}>
            Pick a film to see where it goes. Press a place and the film opens at the minute it turns up.
          </p>
          <ul className={styles.films}>
            {MAPPED.map((film) => {
              const open = film.id === filmId;
              return (
                <li key={film.id} data-open={open ? "" : undefined}>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`places-${film.id}`}
                    onClick={() => chooseFilm(open ? null : film.id)}
                  >
                    <span>{film.short}</span>
                    <span className={styles.count}>
                      {film.places.length === 1 ? film.places[0].name : `${film.places.length} places`}
                    </span>
                  </button>
                  <div id={`places-${film.id}`} className={styles.places} hidden={!open}>
                    <ul>
                      {film.places.map((place) => {
                        const key = `${film.id}-${place.name}`;
                        return (
                          <li key={key}>
                            <a
                              href={filmUrl(film.id, place.at)}
                              target="_blank"
                              rel="noopener"
                              data-picked={shown?.key === key ? "" : undefined}
                              onMouseEnter={() => setHoverKey(key)}
                              onMouseLeave={() => setHoverKey(null)}
                              onFocus={() => setPinKey(key)}
                            >
                              <span className={styles.placeName}>
                                {place.name}, <span>{place.area}</span>
                              </span>
                              <span className={styles.ref}>{gridRef(place.e, place.n)}</span>
                              <span className={styles.at}>{clock(place.at)}</span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                    <a href="#sheet" className={styles.toMap}>
                      Show on the map
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
