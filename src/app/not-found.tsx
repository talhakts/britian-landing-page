import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import styles from "./credits/credits.module.css";

export default function NotFound() {
  return (
    <div className={styles.page}>
      <title>Off the map | Britain Off Map</title>
      <Nav />
      <main className="wrap">
        <div className={styles.head}>
          <h1>This one really is off the map</h1>
          <p>There&rsquo;s no page at this address. It may have moved, or the link may have a typo in it.</p>
          <Link href="/" className={`button ${styles.watch}`}>
            Go to the home page
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
