import React from "react";
import { EXPLORE_THEMES } from "@/data/themes";
import styles from "./ExploreSection.module.css";

export const ExploreSection: React.FC = () => {
  return (
    <section className={styles.exploreSection} id="explore">
      <div className={`container ${styles.exploreContainer}`}>
        {/* Header */}
        <div className={styles.sectionHeader}>
          <div className="coordinate-tag">
            <span className={styles.bracket}>[</span>
            <span>03 &bull; SUBJECT MATTER</span>
            <span className={styles.bracket}>]</span>
          </div>
          <h2 className={styles.title}>WHAT&apos;S OFF THE MAP?</h2>
          <p className={styles.subtitle}>
            Six recurring documentary themes investigating the places omitted from
            mainstream narratives, holiday brochures, and official registers.
          </p>
        </div>

        {/* Editorial Themes Index */}
        <div className={styles.themesList}>
          {EXPLORE_THEMES.map((theme) => (
            <div key={theme.id} className={styles.themeItem}>
              <div className={styles.themeIndex}>
                <span className={styles.numeral}>{theme.numeral}</span>
                <span className={styles.themeCoord}>{theme.coordinates}</span>
              </div>

              <div className={styles.themeMain}>
                <div className={styles.tagWrapper}>
                  <span className={styles.themeTag}>{theme.tag}</span>
                </div>
                <h3 className={styles.themeTitle}>{theme.title}</h3>
                <h4 className={styles.themeSub}>{theme.subtitle}</h4>
              </div>

              <div className={styles.themeDescCol}>
                <p className={styles.themeDescription}>{theme.description}</p>
              </div>

              <div className={styles.themeIconCol}>
                <span className={styles.compassMark}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10" />
                    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="var(--color-orange)" stroke="none" />
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
