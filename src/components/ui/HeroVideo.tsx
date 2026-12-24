"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";

export function HeroVideo() {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const sourceRef = useRef<HTMLSourceElement | null>(null);
  const userPausedRef = useRef(false);
  const reducedMotionRef = useRef(false);

  const [isLoaded, setIsLoaded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [mediaUnavailable, setMediaUnavailable] = useState(false);

  const markUnavailable = useCallback(() => {
    setIsPlaying(false);
    setIsLoaded(false);
    setMediaUnavailable(true);
  }, []);

  const attemptPlay = useCallback(() => {
    const video = videoRef.current;
    if (!video || mediaUnavailable) return;

    if (video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
      markUnavailable();
      return;
    }

    video.muted = true;
    video.defaultMuted = true;

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        if (
          video.error ||
          video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE
        ) {
          markUnavailable();
        } else {
          setIsPlaying(false);
        }
      });
    }
  }, [markUnavailable, mediaUnavailable]);

  useEffect(() => {
    const video = videoRef.current;
    const source = sourceRef.current;
    const frame = frameRef.current;
    if (!video || !frame) return;

    video.controls = false;
    video.muted = true;
    video.defaultMuted = true;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mediaQuery.matches;

    const handlePlaying = () => {
      setIsLoaded(true);
      setIsPlaying(true);
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    video.addEventListener("playing", handlePlaying);
    video.addEventListener("pause", handlePause);
    video.addEventListener("error", markUnavailable);
    source?.addEventListener("error", markUnavailable);

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotionRef.current = event.matches;
      if (event.matches && !video.paused) {
        video.pause();
      }
    };
    mediaQuery.addEventListener("change", handleMotionChange);

    // Handle sources that failed before React hydration completed
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      if (
        video.error ||
        video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE
      ) {
        markUnavailable();
      } else if (!reducedMotionRef.current) {
        attemptPlay();
      }
    });

    let observer: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) {
              if (!video.paused) {
                video.pause();
              }
            } else if (
              !userPausedRef.current &&
              !reducedMotionRef.current &&
              !mediaUnavailable &&
              video.paused &&
              video.networkState !== HTMLMediaElement.NETWORK_NO_SOURCE
            ) {
              attemptPlay();
            }
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(frame);
    }

    return () => {
      cancelled = true;
      video.removeEventListener("playing", handlePlaying);
      video.removeEventListener("pause", handlePause);
      video.removeEventListener("error", markUnavailable);
      source?.removeEventListener("error", markUnavailable);
      mediaQuery.removeEventListener("change", handleMotionChange);
      observer?.disconnect();
    };
  }, [attemptPlay, markUnavailable, mediaUnavailable]);

  const handleTogglePlayback = () => {
    const video = videoRef.current;
    if (!video || mediaUnavailable) return;

    if (video.paused) {
      userPausedRef.current = false;
      attemptPlay();
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  };

  const frameClasses = [
    "hero-photo",
    "video-frame",
    isLoaded ? "is-loaded" : "",
    isPlaying ? "is-playing" : "",
    mediaUnavailable ? "media-unavailable" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={frameRef} className={frameClasses}>
      <Image
        className="video-poster"
        src="/images/poster.webp"
        alt="Two women discussing wellbeing"
        fill
        priority
        sizes="(max-width: 650px) calc(100vw - 48px), (max-width: 1100px) 48vw, 600px"
      />
      <video
        ref={videoRef}
        id="hero-video"
        className="hero-video"
        muted
        loop
        playsInline
        preload="auto"
        aria-label="Illustrative stock footage of a coaching discussion"
      >
        <source
          ref={sourceRef}
          src="/videos/session.mp4"
          type="video/mp4"
          onError={markUnavailable}
        />
      </video>
      <button
        className="video-control"
        type="button"
        aria-label={isPlaying ? "Pause video" : "Play video"}
        aria-controls="hero-video"
        onClick={handleTogglePlayback}
      >
        <span className="play-icon">
          <Icon name="play" />
        </span>
        <span className="pause-icon">
          <Icon name="pause" />
        </span>
      </button>
      <div className="photo-note">
        <span className="round-icon" aria-hidden="true">
          <Icon name="chat" />
        </span>
        <span>Applied wellness coaching</span>
      </div>
    </div>
  );
}
