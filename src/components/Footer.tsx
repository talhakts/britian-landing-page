import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Footer.module.css";

export const Footer: React.FC = () => {
  return (
    <footer className={styles.footer} id="footer">
      <div className={`container ${styles.footerContainer}`}>
        {/* Top Row: Logo and Mission */}
        <div className={styles.topRow}>
          <div className={styles.brandCol}>
            <a href="#" className={styles.logo} aria-label="Britain Off Map">
              <Image
                src="/images/logo.jpg"
                alt="Britain Off Map Logo"
                width={44}
                height={44}
                className={styles.footerLogoImg}
              />
              <div className={styles.logoText}>
                <span className={styles.logoBritain}>BRITAIN</span>
                <span className={styles.logoOffMap}>OFF MAP</span>
              </div>
            </a>
            <p className={styles.tagline}>
              Exploring Britain&apos;s forgotten places, hidden stories and changing
              communities through independent documentary research.
            </p>
          </div>

          <div className={styles.navCol}>
            <h4 className={styles.navTitle}>NAVIGATION</h4>
            <div className={styles.linkList}>
              <a href="#about">About</a>
              <a href="#explore">Themes</a>
              <a href="#youtube-cta">Subscribe</a>
              <Link href="/credits/seaside-towns-35k">Image credits</Link>
            </div>
          </div>

          <div className={styles.channelCol}>
            <h4 className={styles.navTitle}>OFFICIAL CHANNEL</h4>
            <p className={styles.channelDesc}>
              Watch documentary episodes and field investigations.
            </p>
            <a
              href="https://www.youtube.com/@BritainOffMap0"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ytChannelLink}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              <span>youtube.com/@BritainOffMap0</span>
            </a>
          </div>
        </div>

        {/* Bottom Row: Copyright & Coordinates */}
        <div className={styles.bottomRow}>
          <div className={styles.copyright}>
            &copy; {new Date().getFullYear()} Britain Off Map. All rights reserved.
          </div>
          <div className={styles.coordinates}>
            54&deg;31&apos;N 1&deg;33&apos;W &bull; UNITED KINGDOM
          </div>
        </div>
      </div>
    </footer>
  );
};
