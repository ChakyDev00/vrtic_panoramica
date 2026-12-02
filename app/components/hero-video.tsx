"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "./site-image";
import { Icon } from "./icons";
import styles from "./hero-video.module.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function HeroVideo({ framed = false }: { framed?: boolean }) {
  const videoId = framed ? "about-panoramica-video" : "hero-background-video";
  const posterSrc = framed ? "/images/panoramica-about-tour-poster.webp" : "/images/panoramica-original-poster.webp";
  const videoRef = useRef<HTMLVideoElement>(null);
  const wantsPlayback = useRef(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [message, setMessage] = useState("");
  const attachVideo = useCallback((video: HTMLVideoElement | null) => {
    videoRef.current = video;
    // A failed request may finish before React attaches the error handler.
    if (video && (video.error || video.networkState === video.NETWORK_NO_SOURCE)) setUnavailable(true);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isVisible = false;
    video.muted = true;

    const syncPlayback = () => {
      if (document.hidden || !isVisible || !wantsPlayback.current) {
        video.pause();
      } else {
        // Browsers may block autoplay; the play button remains available.
        void video.play().catch(() => {});
      }
    };
    const syncPreference = () => {
      wantsPlayback.current = !preference.matches;
      syncPlayback();
    };
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      syncPlayback();
    });

    syncPreference();
    observer.observe(video);
    preference.addEventListener("change", syncPreference);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", syncPreference);
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, []);

  async function playVideo() {
    const video = videoRef.current;
    if (!video) return;
    wantsPlayback.current = true;
    setMessage("");
    try {
      await video.play();
    } catch {
      wantsPlayback.current = false;
      video.muted = true;
      setMessage("Video nije pokrenut. Pokušajte ponovo dugmetom za reprodukciju.");
    }
  }

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void playVideo();
    } else {
      wantsPlayback.current = false;
      video.pause();
    }
  }

  function toggleSound() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    if (!video.muted && video.paused) void playVideo();
  }

  return <>
    <div className={`${styles.background}${framed ? ` ${styles.framedBackground}` : ""}`} aria-hidden="true">
      <Image src={posterSrc} alt="" fill sizes={framed ? "(max-width: 750px) 90vw, 540px" : "100vw"} priority={!framed} className={styles.poster} />
      <video
        id={videoId}
        ref={attachVideo}
        className={styles.video}
        data-ready={hasPlayed && !unavailable}
        src={framed ? `${basePath}/videos/panoramica-about-tour.mp4` : undefined}
        poster={`${basePath}${posterSrc}`}
        width={framed ? 576 : 1920}
        height={framed ? 640 : 1080}
        muted
        loop
        playsInline
        preload={framed ? "none" : "metadata"}
        tabIndex={-1}
        onPlay={() => setIsPlaying(true)}
        onPlaying={() => setHasPlayed(true)}
        onPause={() => setIsPlaying(false)}
        onVolumeChange={(event) => setIsMuted(event.currentTarget.muted)}
        onError={() => setUnavailable(true)}
      >
        {!framed && <>
          <source src={`${basePath}/videos/panoramica-original-720.mp4`} type="video/mp4" media="(max-width: 750px)" />
          {/* Source errors do not bubble to the video; the final source handles failure. */}
          <source src={`${basePath}/videos/panoramica-original-1080.mp4`} type="video/mp4" onError={() => setUnavailable(true)} />
        </>}
      </video>
    </div>
    {!unavailable && <div className={`${styles.controls}${framed ? ` ${styles.framedControls}` : ""}`} role="group" aria-label={framed ? "Kontrole videa iz Panoramice" : "Kontrole pozadinskog videa"}>
      <button type="button" className={styles.playButton} onClick={togglePlayback} aria-controls={videoId} aria-label={isPlaying ? "Pauziraj video" : "Pokreni video"} title={isPlaying ? "Pauziraj video" : "Pokreni video"}>
        <Icon name={isPlaying ? "pause" : "play"} />
      </button>
      <button type="button" className={styles.soundButton} onClick={toggleSound} aria-controls={videoId} aria-label={isMuted ? "Uključi zvuk" : "Isključi zvuk"} aria-pressed={!isMuted} title={isMuted ? "Uključi zvuk" : "Isključi zvuk"}>
        <Icon name={isMuted ? "volume-off" : "volume"} />
      </button>
    </div>}
    <p className="sr-only" role="status">{message}</p>
  </>;
}
