import React from "react";
import Image from "next/image";
import styles from "./BrandStatement.module.css";

export const BrandStatement: React.FC = () => {
  return (
    <section className={styles.statementSection}>
      {/* Background Graphic Lines & Map Grids */}
      <div className={styles.contourLinesOverlay}>
        <svg
          className={styles.contourSvg}
          viewBox="0 0 1440 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Subtle Topographical Elevation Curves */}
          <path
            d="M-100 120C250 80 450 220 800 160C1150 100 1350 250 1600 200"
            stroke="rgba(224, 109, 59, 0.15)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path
            d="M-100 240C200 200 500 340 850 280C1200 220 1400 380 1600 320"
            stroke="rgba(255, 255, 255, 0.06)"
            strokeWidth="1.5"
          />
          <path
            d="M-100 380C300 320 600 460 950 400C1300 340 1450 500 1600 440"
            stroke="rgba(224, 109, 59, 0.12)"
            strokeWidth="1.25"
          />
          <path
            d="M-100 500C350 440 650 580 1050 520C1400 460 1500 580 1600 540"
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className={`container ${styles.statementContainer}`}>
        {/* Shield / Brand Emblem */}
        <div className={styles.shieldEmblem}>
          <Image
            src="/images/logo.jpg"
            alt="Britain Off Map Official Logo"
            width={72}
            height={72}
            className={styles.brandLogoImg}
          />
        </div>

        {/* Small Brand Subtitle */}
        <p className={styles.statementTag}>BRITAIN OFF MAP &bull; MANIFESTO</p>

        {/* Large Typography Statement */}
        <h2 className={styles.statementHeadline}>
          LOOK CLOSER.
          <br />
          THERE&apos;S ALWAYS
          <br />
          <span className={styles.headlineAccent}>MORE TO THE STORY.</span>
        </h2>

        {/* Subtle Coordinates & Map Mark */}
        <div className={styles.coordinateStamp}>
          <span className={styles.orangeLine} />
          <span className={styles.coordsText}>
            54&deg;31&apos;N 1&deg;33&apos;W &bull; DOCUMENTING THE UNRECORDED ISLES
          </span>
          <span className={styles.orangeLine} />
        </div>
      </div>
    </section>
  );
};
