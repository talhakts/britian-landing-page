import Link from "next/link";
import { getPhotographers } from "@/data/credits";
import styles from "./Photographers.module.css";

/** Phones show this many names; keep in step with the stylesheet. */
const ON_PHONES = 60;

export function Photographers() {
  const names = getPhotographers();
  return (
    <section className={styles.section} aria-labelledby="photographers-title">
      <div className={`wrap ${styles.layout}`}>
        <h2 id="photographers-title">Somebody stood in the rain for these</h2>
        <div>
          <p>
            The films lean on photographs that volunteers have shared on Geograph and Wikimedia Commons. We list them
            film by film, with a link back to every original.
          </p>
          <Link href="/credits" className={styles.link}>
            See the photo credits
          </Link>
        </div>
        <ul className={styles.names} aria-label="Photographers credited so far">
          {names.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        {names.length > ON_PHONES ? (
          <p className={styles.more}>
            and <Link href="/credits">{names.length - ON_PHONES} more</Link>
          </p>
        ) : null}
      </div>
    </section>
  );
}
