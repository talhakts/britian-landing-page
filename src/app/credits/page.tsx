import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { getAllCreditSlugs, getCreditsBySlug } from "@/data/credits";
import { FILMS } from "@/data/films";
import styles from "./credits.module.css";

export const metadata: Metadata = {
  title: "Photo credits | Britain Off Map",
  description: "Who took the photographs in each Britain Off Map film, with links to the originals.",
  alternates: { canonical: "/credits" },
};

export default function CreditsIndexPage() {
  const slugs = getAllCreditSlugs();
  const films = FILMS.filter((film) => film.credits && slugs.includes(film.credits));
  return (
    <div className={styles.page}>
      <Nav />
      <main className="wrap">
        <div className={styles.head}>
          <h1>Photo credits</h1>
          <p>Pick a film to see who took each photograph, where it was taken, and where to find the original.</p>
        </div>
        <ul className={styles.filmList}>
          {films.map((film) => (
            <li key={film.id}>
              <Link href={`/credits/${film.credits}`}>
                <Image src={`/images/films/${film.id}.jpg`} alt="" width={1280} height={720} sizes="(max-width: 700px) 92vw, 280px" />
                <span>
                  <strong>{film.title}</strong>
                  <span>{getCreditsBySlug(film.credits!)!.credits.length} photographs credited</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </div>
  );
}
