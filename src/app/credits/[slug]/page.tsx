import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getCreditsBySlug, getAllCreditSlugs } from "@/data/credits";
import styles from "./CreditsPage.module.css";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllCreditSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = getCreditsBySlug(slug);

  return {
    title: "Image credits | Britain Off Map",
    description: data
      ? `Photographic and archive image credits for ${data.videoTitle}`
      : "Image credits | Britain Off Map",
    robots: {
      index: false,
      follow: true,
    },
  };
}

export default async function CreditsSlugPage({ params }: PageProps) {
  const { slug } = await params;
  const data = getCreditsBySlug(slug);

  if (!data) {
    notFound();
  }

  const defaultLicense = "CC BY-SA 2.0";
  const defaultLicenseUrl = "https://creativecommons.org/licenses/by-sa/2.0/";
  const defaultSource = "Geograph";

  return (
    <div className={styles.pageWrapper}>
      {/* Reusable Navbar */}
      <Navbar />

      <main className={styles.mainContent}>
        <div className={styles.creditsContainer}>
          {/* Top Header Block */}
          <header className={styles.headerBlock}>
            {/* 1. Small heading line: "IMAGE CREDITS" */}
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowBracket}>[</span>
              <span>IMAGE CREDITS</span>
              <span className={styles.eyebrowBracket}>]</span>
            </div>

            {/* 2. H1: the video title */}
            <h1 className={styles.title}>{data.videoTitle}</h1>

            {/* 3. Link button "Watch on YouTube" (only render if youtubeUrl is not empty) */}
            {data.youtubeUrl && data.youtubeUrl.trim() !== "" ? (
              <div className={styles.headerActions}>
                <a
                  href={data.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.youtubeBtn}
                  id="credits-watch-youtube"
                >
                  <svg
                    className={styles.youtubeIcon}
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                  <span>Watch on YouTube</span>
                </a>
              </div>
            ) : null}
          </header>

          {/* 4. Short intro paragraph & 5. Visible link to the licence */}
          <section className={styles.introSection} aria-label="Attribution Overview">
            <p className={styles.introText}>
              Photographs credited below are sourced from Geograph (
              <a
                href="https://www.geograph.org.uk"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.introLink}
              >
                geograph.org.uk
              </a>
              ) and used under the Creative Commons Attribution-ShareAlike 2.0 licence (
              <a
                href="https://creativecommons.org/licenses/by-sa/2.0/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.introLink}
              >
                CC BY-SA 2.0
              </a>
              ). Stock footage from licensed providers is not listed here.
            </p>

            <div className={styles.licenceInfoRow}>
              <span>Creative Commons Licence:</span>
              <a
                href="https://creativecommons.org/licenses/by-sa/2.0/"
                target="_blank"
                rel="noopener noreferrer"
              >
                https://creativecommons.org/licenses/by-sa/2.0/
              </a>
            </div>
          </section>

          {/* 6. The changes note (changesNote) in a highlighted note box */}
          {data.changesNote ? (
            <div className={styles.noteBox} role="note" aria-label="Editorial modifications">
              <div className={styles.noteHeader}>
                <span className={styles.noteBadge}>Editorial Note &amp; Image Modifications</span>
              </div>
              <p className={styles.noteText}>{data.changesNote}</p>
            </div>
          ) : null}

          {/* 7. Credits table */}
          <section className={styles.tableSection} aria-label="Credits List">
            <h2 className={styles.tableTitle}>Attribution Ledger</h2>
            <div className={styles.tableResponsive}>
              <table className={styles.creditsTable}>
                <caption className={styles.srOnly}>
                  Photographic credits and creative commons licenses for {data.videoTitle}
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Scene</th>
                    <th scope="col">Time</th>
                    <th scope="col">Location</th>
                    <th scope="col">Photo title</th>
                    <th scope="col">Photographer</th>
                    <th scope="col">Source</th>
                    <th scope="col">Licence</th>
                  </tr>
                </thead>
                <tbody>
                  {data.credits.map((item, index) => {
                    const sourceName = item.sourceName || defaultSource;
                    const licenseName = item.license || defaultLicense;
                    const licenseUrl = item.licenseUrl || defaultLicenseUrl;
                    const isValidUrl =
                      item.sourceUrl &&
                      item.sourceUrl.trim() !== "" &&
                      item.sourceUrl !== "TODO" &&
                      (item.sourceUrl.startsWith("http://") ||
                        item.sourceUrl.startsWith("https://"));

                    return (
                      <tr key={`credit-row-${item.sceneNo}-${index}`}>
                        <td data-label="Scene" className={styles.sceneCol}>
                          #{item.sceneNo}
                        </td>
                        <td data-label="Time" className={styles.timeCol}>
                          {item.timecode}
                        </td>
                        <td data-label="Location" className={styles.locationCol}>
                          {item.location}
                        </td>
                        <td data-label="Photo title">
                          {isValidUrl ? (
                            <a
                              href={item.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={styles.titleLink}
                            >
                              {item.photoTitle}
                            </a>
                          ) : (
                            <span className={styles.titlePending}>
                              {item.photoTitle}
                            </span>
                          )}
                        </td>
                        <td data-label="Photographer" className={styles.photographerCol}>
                          {item.photographer}
                        </td>
                        <td data-label="Source" className={styles.sourceCol}>
                          {sourceName}
                        </td>
                        <td data-label="Licence">
                          <a
                            href={licenseUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.licenseLink}
                          >
                            {licenseName}
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* 8. Comprehensive Legal Disclaimer */}
          <section className={styles.disclaimerBlock} aria-label="Legal Disclaimer">
            <h3 className={styles.disclaimerTitle}>LEGAL NOTICE &amp; ATTRIBUTION DISCLAIMER</h3>
            <p className={styles.disclaimerText}>
              No endorsement, sponsorship, or association by the photographers, creators, or licensors with Britain Off Map, this video, or website is implied.
            </p>
            <p className={styles.disclaimerText}>
              All imagery has been adapted, cropped, scaled, and presented using pan-and-zoom (Ken Burns) cinematography in accordance with Creative Commons commercial use or Public Domain licences.
            </p>
            <p className={styles.disclaimerText}>
              If you are a photographer or copyright holder and wish to request a correction, credit modification, or image removal, please reach out via our{" "}
              <a
                href="https://www.youtube.com/@BritainOffMap0"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.channelLink}
              >
                official YouTube channel
              </a>
              .
            </p>
          </section>

          {/* 9. A "Back to Britain Off Map" link to "/" */}
          <nav className={styles.pageNav} aria-label="Page Navigation">
            <Link href="/" className={styles.backLink}>
              &larr; Back to Britain Off Map
            </Link>
          </nav>
        </div>
      </main>

      {/* Reusable Footer */}
      <Footer />
    </div>
  );
}
