import React from "react";
import Image from "next/image";
import styles from "./IntroSection.module.css";

export const IntroSection: React.FC = () => {
  return (
    <section className={styles.introSection} id="about">
      <div className={`container ${styles.introContainer}`}>
        {/* Section Metadata Header */}
        <div className={styles.headerRow}>
          <div className="coordinate-tag">
            <span className={styles.bracket}>[</span>
            <span>01 &bull; THE MISSION</span>
            <span className={styles.bracket}>]</span>
          </div>
          <span className={styles.dateStamp}>EST. ARCHIVE DISPATCHES</span>
        </div>

        {/* Main Grid */}
        <div className={styles.contentGrid}>
          <div className={styles.leftCol}>
            <p className={styles.eyebrow}>EDITORIAL PROLOGUE</p>
            <h2 className={styles.heading}>
              BRITAIN, OFF THE BEATEN PATH.
            </h2>
            <div className={styles.accentLine} />
          </div>

          <div className={styles.rightCol}>
            <p className={styles.leadParagraph}>
              Britain Off Map explores places and stories that are often
              overlooked by tourist maps, mainstream broadcasters, and travel guides.
            </p>

            <div className={styles.storiesGrid}>
              <div className={styles.storyPill}>
                <span className={styles.pillBullet} />
                <span>Forgotten towns</span>
              </div>
              <div className={styles.storyPill}>
                <span className={styles.pillBullet} />
                <span>Changing communities</span>
              </div>
              <div className={styles.storyPill}>
                <span className={styles.pillBullet} />
                <span>Unexpected house prices</span>
              </div>
              <div className={styles.storyPill}>
                <span className={styles.pillBullet} />
                <span>Lost seaside resorts</span>
              </div>
              <div className={styles.storyPill}>
                <span className={styles.pillBullet} />
                <span>Old industrial centres</span>
              </div>
              <div className={styles.storyPill}>
                <span className={styles.pillBullet} />
                <span>Quiet villages &amp; hidden histories</span>
              </div>
            </div>

            <p className={styles.closingThought}>
              We travel with a slow camera and genuine curiosity — documenting the
              quiet shifts, industrial remnants, and human resilience across England,
              Scotland, and Wales.
            </p>
          </div>
        </div>

        {/* Editorial Pull Banner */}
        <div className={styles.pullCard}>
          <div className={styles.pullImageContainer}>
            <Image
              src="/images/industrial-town.jpg"
              alt="British Canal Viaduct and Industrial Heritage"
              fill
              className={styles.pullImage}
              sizes="(max-width: 768px) 100vw, 400px"
            />
            <div className={styles.pullImageBadge}>FIELD ARCHIVE: ROCHDALE &amp; CALDER VALLEY</div>
          </div>
          <div className={styles.pullContent}>
            <blockquote className={styles.quote}>
              &ldquo;The map tells you where roads lead. It doesn&apos;t tell you what
              happened to the people when the mills fell silent, or why a three-bedroom
              house by the sea costs less than a car.&rdquo;
            </blockquote>
            <div className={styles.quoteSource}>
              <strong>Britain Off Map</strong> &mdash; Field Journal Notes
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
