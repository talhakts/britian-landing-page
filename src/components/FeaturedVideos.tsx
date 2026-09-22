"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FEATURED_STORIES, VideoStory } from "@/data/videos";
import { VideoModal } from "./VideoModal";
import styles from "./FeaturedVideos.module.css";

export const FeaturedVideos: React.FC = () => {
  const [activeStory, setActiveStory] = useState<VideoStory | null>(null);

  const featured = FEATURED_STORIES[0];
  const secondaryStories = FEATURED_STORIES.slice(1);

  return (
    <section className={styles.section} id="stories">
      <div className={`container ${styles.container}`}>
        {/* Section Header */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <div className="coordinate-tag">
              <span className={styles.bracket}>[</span>
              <span>02 &bull; DOCUMENTARY ARCHIVES</span>
              <span className={styles.bracket}>]</span>
            </div>
            <h2 className={styles.title}>LATEST STORIES</h2>
          </div>
          <div className={styles.headerRight}>
            <p className={styles.headerDescription}>
              Short documentary films exploring the architectural quirks,
              forgotten histories, and shifting economic landscapes of Britain.
            </p>
            <a
              href="https://www.youtube.com/@BritainOffMap0"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.viewAllLink}
            >
              <span>View all on YouTube</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

        {/* Lead Featured Story Card */}
        {featured && (
          <div className={styles.leadCard} onClick={() => setActiveStory(featured)}>
            <div className={styles.leadImageWrapper}>
              <Image
                src={featured.thumbnail}
                alt={featured.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1200px"
                className={styles.cardImage}
              />
              <div className={styles.cardOverlay} />
              <div className={styles.leadDurationBadge}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.2 3.1.8-1.3-4.5-2.7V7z" />
                </svg>
                <span>{featured.duration}</span>
              </div>
              <div className={styles.playButtonLead}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>

            <div className={styles.leadDetails}>
              <div className={styles.metaRow}>
                <span className={styles.categoryPill}>{featured.category}</span>
                <span className={styles.leadCoordinates}>
                  {featured.coordinates} &bull; {featured.location}
                </span>
              </div>
              <h3 className={styles.leadTitle}>{featured.title}</h3>
              <p className={styles.leadSynopsis}>{featured.synopsis}</p>
              
              <div className={styles.cardFooter}>
                <button type="button" className={styles.watchInteractionBtn}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                  <span>WATCH VIDEO</span>
                </button>
                <span className={styles.channelLabel}>Britain Off Map &bull; YouTube</span>
              </div>
            </div>
          </div>
        )}

        {/* Secondary Stories Grid */}
        <div className={styles.secondaryGrid}>
          {secondaryStories.map((story) => (
            <div
              key={story.id}
              className={styles.storyCard}
              onClick={() => setActiveStory(story)}
            >
              <div className={styles.storyImageWrapper}>
                <Image
                  src={story.thumbnail}
                  alt={story.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className={styles.cardImage}
                />
                <div className={styles.cardOverlay} />
                <div className={styles.durationBadge}>{story.duration}</div>
                <div className={styles.playButtonSmall}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>

              <div className={styles.storyContent}>
                <div className={styles.storyMeta}>
                  <span className={styles.categoryPillSmall}>{story.category}</span>
                  <span className={styles.locationSmall}>{story.location}</span>
                </div>
                <h4 className={styles.storyTitle}>{story.title}</h4>
                <p className={styles.storyExcerpt}>{story.synopsis}</p>
                
                <div className={styles.storyActionRow}>
                  <span className={styles.watchText}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                    <span>WATCH STORY</span>
                  </span>
                  <svg className={styles.arrowIcon} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal Interaction */}
      <VideoModal story={activeStory} onClose={() => setActiveStory(null)} />
    </section>
  );
};
