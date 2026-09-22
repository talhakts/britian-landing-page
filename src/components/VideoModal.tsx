"use client";

import React, { useEffect } from "react";
import { VideoStory } from "@/data/videos";
import styles from "./VideoModal.module.css";

interface VideoModalProps {
  story: VideoStory | null;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ story, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (story) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [story, onClose]);

  if (!story) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose} role="dialog" aria-modal="true">
      <div className={styles.modalDialog} onClick={(e) => e.stopPropagation()}>
        {/* Header Bar */}
        <div className={styles.modalHeader}>
          <div className={styles.modalMeta}>
            <span className={styles.categoryBadge}>{story.category}</span>
            <span className={styles.coordinates}>{story.coordinates} &bull; {story.location}</span>
          </div>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close documentary player"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Video Player Box / Embed */}
        <div className={styles.playerContainer}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${story.youtubeId || "dQw4w9WgXcQ"}?autoplay=1&rel=0`}
            title={story.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className={styles.iframe}
          />
        </div>

        {/* Story Details Footer */}
        <div className={styles.modalFooter}>
          <div className={styles.infoCol}>
            <h3 className={styles.storyTitle}>{story.title}</h3>
            <p className={styles.storySynopsis}>{story.synopsis}</p>
          </div>
          <div className={styles.actionCol}>
            <a
              href={story.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              <span>WATCH ON YOUTUBE</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
