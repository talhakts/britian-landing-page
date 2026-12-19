import Image from "next/image";
import Link from "next/link";
import { CHANNEL_URL, FILMS, filmUrl, type Film } from "@/data/films";
import styles from "./Films.module.css";

const date = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function Card({ film, lead = false }: { film: Film; lead?: boolean }) {
  return (
    <li className={lead ? styles.lead : undefined}>
      <a href={filmUrl(film.id)} target="_blank" rel="noopener" className={styles.film}>
        <Image
          src={`/images/films/${film.id}.jpg`}
          alt=""
          width={1280}
          height={720}
          sizes={lead ? "(max-width: 900px) 92vw, 800px" : "(max-width: 560px) 92vw, (max-width: 1000px) 45vw, 420px"}
        />
        <h3>{film.title}</h3>
      </a>
      {lead && film.places.length > 1 ? (
        <p className={styles.stops}>In this one: {film.places.map((place) => place.name).join(", ")}.</p>
      ) : null}
      <p className={styles.meta}>
        {date.format(new Date(film.published))}, {film.length}
        {film.credits ? (
          <>
            {" "}
            <Link href={`/credits/${film.credits}`}>Photo credits</Link>
          </>
        ) : null}
      </p>
    </li>
  );
}

export function Films() {
  const [latest, ...rest] = FILMS;
  return (
    <section id="films" className={styles.section} aria-labelledby="films-title">
      <div className="wrap">
        <div className={styles.head}>
          <h2 id="films-title">All {FILMS.length} films</h2>
          <a href={CHANNEL_URL} target="_blank" rel="noopener">
            Open the channel on YouTube
          </a>
        </div>
        <ul className={styles.grid}>
          <Card film={latest} lead />
          {rest.map((film) => (
            <Card key={film.id} film={film} />
          ))}
        </ul>
      </div>
    </section>
  );
}
