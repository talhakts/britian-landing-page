import Image from "next/image";
import Link from "next/link";
import { CHANNEL_URL, SUBSCRIBE_URL } from "@/data/films";
import styles from "./Footer.module.css";

function Lighthouse() {
  return (
    <svg className={styles.lighthouse} viewBox="0 0 900 420" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="beam" x1="1" x2="0">
          <stop offset="0" stopColor="#ffcb85" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffcb85" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g className={styles.beam}>
        <path d="M640 112L-420 0V250Z" fill="url(#beam)" />
      </g>
      <path className={styles.sea} d="M-1600 372q40 -9 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V420H-1600Z" />
      <path className={styles.wave} d="M40 392h110M210 400h160M96 408h60" />
      <path className={styles.rock} d="M410 420C440 372 478 350 520 336C560 300 600 296 636 292H672C730 296 790 330 900 342V420Z" />
      <path className={styles.rockCut} d="M500 372c40-10 70-34 100-40M690 330c50 10 90 30 140 34M620 372c50 4 90 12 120 24" />
      <path className={styles.tower} d="M622 296L630 138H654L662 296Z" />
      <path className={styles.band} d="M627.500 190H656.500L658 222H626ZM624.500 254H659.500L661 284H623Z" />
      <path className={styles.tower} d="M622 130H662V139H622ZM629 98H655V130H629ZM625 98L642 80L659 98ZM640.500 70H643.500V84H640.500Z" />
      <rect className={styles.lamp} x="633" y="102" width="18" height="24" />
      <path className={styles.tower} d="M672 294v-26h52v28zM667 270l31-20 31 20z" />
      <path className={styles.lamp} d="M684 274h9v10h-9zM704 274h9v10h-9z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className={`on-dark ${styles.footer}`}>
      <Lighthouse />
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.pitch}>
          <h2>There&rsquo;s plenty more Britain where that came from</h2>
          <a href={SUBSCRIBE_URL} target="_blank" rel="noopener" className="button">
            Subscribe on YouTube
          </a>
        </div>
        <div className={styles.base}>
          <Image src="/images/badge.png" alt="" width={72} height={72} />
          <nav aria-label="Footer">
            <Link href="/#map">Map</Link>
            <Link href="/#films">Films</Link>
            <Link href="/credits">Photo credits</Link>
            <a href={CHANNEL_URL} target="_blank" rel="noopener">
              YouTube
            </a>
          </nav>
          <p>
            &copy; {new Date().getFullYear()} Britain Off Map. Coastline from Natural Earth. Grid references contain OS
            data &copy; Crown copyright and database right.
          </p>
        </div>
      </div>
    </footer>
  );
}
