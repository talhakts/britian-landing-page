import React from "react";
import Image from "next/image";
import styles from "./Hero.module.css";

export const Hero: React.FC = () => {
  return (
    <section className={styles.heroSection} id="hero">
      {/* Background Image with Cinematic Overlays */}
      <div className={styles.imageBackdrop}>
        <Image
          src="/images/hero-street.jpg"
          alt="Overcast British Northern Street Terraced Houses"
          fill
          priority
          sizes="100vw"
          className={styles.heroImage}
        />
        <div className={styles.vignette} />
        <div className={styles.gradientOverlay} />
        <div className={styles.mapGridOverlay} />
      </div>

      {/* Hero Content Container */}
      <div className={`container ${styles.contentWrapper}`}>
        {/* Top Badges & Coordinates */}
        <div className={styles.metaRow}>
          <div className="documentary-stamp documentary-stamp-dark">
            <span className={styles.liveDot} />
            DOCUMENTARY SERIES
          </div>
          <div className="coordinate-tag">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
            54°31&apos;N 1°33&apos;W &bull; BRITISH ISLES
          </div>
        </div>

        {/* Small Brand Label */}
        <p className={styles.brandSubheading}>BRITAIN OFF MAP</p>

        {/* Main Cinematic Headline */}
        <h1 className={styles.mainHeadline}>
          THERE&apos;S MORE TO BRITAIN
          <br />
          <span className={styles.headlineHighlight}>THAN THE MAP SHOWS.</span>
        </h1>

        {/* Supporting Editorial Paragraph */}
        <p className={styles.supportingCopy}>
          Exploring the forgotten places, hidden stories and changing communities
          of Britain.
        </p>

        {/* Action Buttons */}
        <div className={styles.buttonGroup}>
          <a
            href="https://www.youtube.com/@BritainOffMap0"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            id="hero-watch-btn"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
            <span>WATCH ON YOUTUBE</span>
          </a>

          <a href="#stories" className="btn-secondary" id="hero-explore-btn">
            <span>EXPLORE THE CHANNEL</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
        </div>

        {/* Subtle Bottom Field Note */}
        <div className={styles.fieldNote}>
          <span className={styles.fieldNoteLine} />
          <p className={styles.fieldNoteText}>
            Independent documentary research &bull; Weekly field dispatches
          </p>
        </div>
      </div>
    </section>
  );
};
