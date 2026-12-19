import Image from "next/image";
import Link from "next/link";
import { SUBSCRIBE_URL } from "@/data/films";
import styles from "./Nav.module.css";

export function Nav() {
  return (
    <header className={styles.nav}>
      <div className={`wrap ${styles.row}`}>
        <Link href="/" className={styles.badge}>
          <Image src="/images/badge.png" alt="Britain Off Map home" width={56} height={56} priority />
        </Link>
        <nav className={styles.links} aria-label="Main">
          <Link href="/#map">Map</Link>
          <Link href="/#films">Films</Link>
          <Link href="/credits">Photo credits</Link>
        </nav>
        <a href={SUBSCRIBE_URL} target="_blank" rel="noopener" className={styles.subscribe}>
          Subscribe
        </a>
      </div>
    </header>
  );
}
