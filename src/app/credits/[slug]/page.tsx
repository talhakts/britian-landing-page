import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CreditsTable } from "@/components/CreditsTable";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { getAllCreditSlugs, getCreditsBySlug } from "@/data/credits";
import { CHANNEL_URL } from "@/data/films";
import styles from "../credits.module.css";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllCreditSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = getCreditsBySlug(slug);

  return {
    title: data ? `Photo credits: ${data.videoTitle} | Britain Off Map` : "Photo credits | Britain Off Map",
    description: data ? `Photographers, licences and original links for ${data.videoTitle}` : undefined,
    robots: { index: false, follow: true },
  };
}

export default async function CreditsSlugPage({ params }: PageProps) {
  const { slug } = await params;
  const data = getCreditsBySlug(slug);
  if (!data) notFound();

  return (
    <div className={styles.page}>
      <Nav />
      <main className="wrap">
        <div className={styles.head}>
          <p className={styles.back}>
            <Link href="/credits">All photo credits</Link>
          </p>
          <h1>{data.videoTitle}</h1>
          <p>
            These are the photographs used in the film, in the order they appear. Each one links to the original, and its
            licence is listed beside it. {data.changesNote}
          </p>
          {data.youtubeUrl ? (
            <a href={data.youtubeUrl} target="_blank" rel="noopener" className={`button ${styles.watch}`}>
              Watch the film
            </a>
          ) : null}
        </div>

        <CreditsTable credits={data.credits} youtubeUrl={data.youtubeUrl} />

        <section className={styles.notes} aria-labelledby="notes-title">
          <h2 id="notes-title">Is one of these yours?</h2>
          <p>
            If a name, link or licence is wrong, or you&rsquo;d like a photograph taken out, tell us through{" "}
            <a href={CHANNEL_URL} target="_blank" rel="noopener">
              the YouTube channel
            </a>{" "}
            and we&rsquo;ll put it right.
          </p>
          <p>
            The photographers and licensors listed here don&rsquo;t endorse or sponsor Britain Off Map, the film or this
            site. Stock footage from licensed providers isn&rsquo;t listed.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
