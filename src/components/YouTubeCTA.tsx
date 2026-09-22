import React from "react";
import styles from "./YouTubeCTA.module.css";

export const YouTubeCTA: React.FC = () => {
  return (
    <section className={styles.ctaSection} id="youtube-cta">
      <div className={`container ${styles.ctaContainer}`}>
        <div className={styles.ctaBox}>
          {/* Top Label */}
          <div className={styles.labelRow}>
            <span className={styles.badge}>
              <span className={styles.livePulse} />
              OFFICIAL CHANNEL &bull; @BRITAINOFFMAP0
            </span>
          </div>

          {/* Heading */}
          <h2 className={styles.heading}>
            THE STORY CONTINUES ON YOUTUBE.
          </h2>

          {/* Supporting Copy */}
          <p className={styles.description}>
            New places. New stories. Britain you probably haven&apos;t seen before.
            Subscribe to join our independent documentary expeditions every week.
          </p>

          {/* Subscribe CTA Button */}
          <div className={styles.actionRow}>
            <a
              href="https://www.youtube.com/@BritainOffMap0?sub_confirmation=1"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              id="subscribe-cta-btn"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              <span>SUBSCRIBE ON YOUTUBE</span>
            </a>
          </div>

          {/* Channel Highlights Strip */}
          <div className={styles.perksStrip}>
            <div className={styles.perk}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <span>4K Documentary Films</span>
            </div>
            <div className={styles.perk}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <span>Archival Research &amp; Data</span>
            </div>
            <div className={styles.perk}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <span>Zero Clickbait &bull; Pure History</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
