import Image from "next/image";
import { FILMS, filmUrl } from "@/data/films";
import { LightNote } from "./LightNote";
import { Nav } from "./Nav";
import { Scene } from "./Scene";
import { Wordmark } from "./Wordmark";
import styles from "./Hero.module.css";

export function Hero() {
  const latest = FILMS[0];
  return (
    <div className={styles.hero}>
      <div className={styles.disc} aria-hidden="true" />
      <Nav />
      <div className={`wrap ${styles.title}`}>
        <h1 className={styles.mark}>
          <Wordmark />
        </h1>
        <div className={styles.intro}>
          <p className={styles.tagline}>The Britain nobody talks about</p>
          <p>Documentaries about the towns, houses and histories that never make the postcard.</p>
        </div>
      </div>
      <div className={styles.scene}>
        <Scene />
      </div>
      <div className={`on-dark ${styles.strip}`}>
        <div className={`wrap ${styles.stripRow}`}>
          <a href={filmUrl(latest.id)} target="_blank" rel="noopener" className={styles.latest}>
            <Image src={`/images/films/${latest.id}.jpg`} alt="" width={160} height={90} priority />
            <span>
              <span className={styles.label}>Latest film, {latest.length}</span>
              <span className={styles.latestTitle}>{latest.title}</span>
            </span>
          </a>
          <LightNote />
        </div>
      </div>
    </div>
  );
}
