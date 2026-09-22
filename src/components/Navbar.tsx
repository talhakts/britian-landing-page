"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import styles from "./Navbar.module.css";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}
      id="top-nav"
    >
      <div className={`container ${styles.navContainer}`}>
        {/* Brand Logo */}
        <a href="#" className={styles.logo} aria-label="Britain Off Map Home">
          <div className={styles.shieldWrapper}>
            <Image
              src="/images/logo.jpg"
              alt="Britain Off Map Logo"
              width={44}
              height={44}
              className={styles.navbarLogoImg}
              priority
            />
          </div>
          <div className={styles.logoText}>
            <span className={styles.logoBritain}>BRITAIN</span>
            <span className={styles.logoOffMap}>OFF MAP</span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className={styles.desktopNav} aria-label="Main Navigation">
          <a href="#about" className={styles.navLink}>
            About
          </a>
          <a href="#stories" className={styles.navLink}>
            Videos
          </a>
          <a href="#explore" className={styles.navLink}>
            Themes
          </a>
          <a
            href="https://www.youtube.com/@BritainOffMap0"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.navLink}
          >
            YouTube
          </a>
        </nav>

        {/* Primary Action Button */}
        <div className={styles.actions}>
          <a
            href="https://www.youtube.com/@BritainOffMap0"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            id="nav-youtube-btn"
          >
            <svg
              className={styles.ytIcon}
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
            <span>WATCH ON YOUTUBE</span>
          </a>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            className={styles.menuToggle}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle menu"
            id="mobile-menu-btn"
          >
            <span
              className={`${styles.bar} ${mobileMenuOpen ? styles.open : ""}`}
            />
            <span
              className={`${styles.bar} ${mobileMenuOpen ? styles.open : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`${styles.mobileDrawer} ${
          mobileMenuOpen ? styles.drawerOpen : ""
        }`}
      >
        <div className={styles.mobileNavLinks}>
          <a href="#about" onClick={closeMenu} className={styles.mobileLink}>
            <span className={styles.mobileLinkNum}>01</span>
            <span>About Britain Off Map</span>
          </a>
          <a href="#stories" onClick={closeMenu} className={styles.mobileLink}>
            <span className={styles.mobileLinkNum}>02</span>
            <span>Featured Stories</span>
          </a>
          <a href="#explore" onClick={closeMenu} className={styles.mobileLink}>
            <span className={styles.mobileLinkNum}>03</span>
            <span>What We Explore</span>
          </a>
          <a
            href="https://www.youtube.com/@BritainOffMap0"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className={styles.mobileLink}
          >
            <span className={styles.mobileLinkNum}>04</span>
            <span>Official YouTube Channel</span>
          </a>
        </div>
        <div className={styles.mobileDrawerCta}>
          <a
            href="https://www.youtube.com/@BritainOffMap0"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ width: "100%" }}
            onClick={closeMenu}
          >
            WATCH ON YOUTUBE
          </a>
        </div>
      </div>
    </header>
  );
};
