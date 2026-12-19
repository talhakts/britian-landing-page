"use client";

import { useState } from "react";
import type { CreditItem } from "@/data/credits/types";
import { parseClock } from "@/data/films";
import styles from "./CreditsTable.module.css";

const DEFAULT_LICENCE = "CC BY-SA 2.0";
const DEFAULT_LICENCE_URL = "https://creativecommons.org/licenses/by-sa/2.0/";

function isLink(url: string | undefined): url is string {
  return !!url && /^https?:\/\//.test(url);
}

function Timecode({ at, youtubeUrl }: { at: string; youtubeUrl: string }) {
  const seconds = parseClock(at);
  if (!youtubeUrl || seconds === null) return <>{at}</>;
  return (
    <a href={`${youtubeUrl}&t=${seconds}s`} target="_blank" rel="noopener" aria-label={`Watch from ${at}`}>
      {at}
    </a>
  );
}

export function CreditsTable({ credits, youtubeUrl }: { credits: CreditItem[]; youtubeUrl: string }) {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const rows = needle
    ? credits.filter((item) =>
        `${item.photographer} ${item.photoTitle} ${item.location} ${item.sourceName ?? ""}`.toLowerCase().includes(needle),
      )
    : credits;

  return (
    <section aria-label="Photographs">
      <div className={styles.bar}>
        <label htmlFor="credit-search">Find a photographer or place</label>
        <input id="credit-search" type="search" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} />
        <p role="status">
          {needle ? `${rows.length} of ${credits.length} photographs` : `${credits.length} photographs`}
        </p>
      </div>

      {rows.length === 0 ? (
        <p className={styles.empty}>Nothing matches &ldquo;{query}&rdquo;. Try a surname, or just part of a place name.</p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Time</th>
              <th scope="col">Photograph</th>
              <th scope="col">Taken by</th>
              <th scope="col">Source and licence</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((item, index) => {
              const place = item.location === "United Kingdom" || item.photoTitle.includes(item.location) ? "" : item.location;
              return (
                <tr key={`${item.sceneNo}-${index}`}>
                  <td className={styles.time}>
                    <Timecode at={item.timecode} youtubeUrl={youtubeUrl} />
                    {item.alsoAt?.map((at) => (
                      <Timecode key={at} at={at} youtubeUrl={youtubeUrl} />
                    ))}
                  </td>
                  <td className={styles.photo}>
                    {isLink(item.sourceUrl) ? (
                      <a href={item.sourceUrl} target="_blank" rel="noopener">
                        {item.photoTitle}
                      </a>
                    ) : (
                      item.photoTitle
                    )}
                    {place ? <span>{place}</span> : null}
                  </td>
                  <td className={styles.by}>{item.photographer}</td>
                  <td className={styles.licence}>
                    {item.sourceName || "Geograph"},{" "}
                    {item.license && !item.licenseUrl ? (
                      item.license.toLowerCase()
                    ) : (
                      <a href={item.licenseUrl || DEFAULT_LICENCE_URL} target="_blank" rel="noopener license">
                        {item.license || DEFAULT_LICENCE}
                      </a>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </section>
  );
}
