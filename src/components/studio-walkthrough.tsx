"use client";

import { useEffect, useRef } from "react";
import { studioPlatform } from "@/config/site";

export function StudioWalkthrough({ label, openVideo }: { label: string; openVideo: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!video || reducedMotion.matches || !("IntersectionObserver" in window)) return;

    let hasEnteredView = false;
    let resumeOnReturn = false;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        if (!video.paused) {
          resumeOnReturn = true;
          video.pause();
        }
        return;
      }

      if (entry.intersectionRatio < 0.4) return;
      const shouldPlay = !hasEnteredView || resumeOnReturn;
      hasEnteredView = true;
      resumeOnReturn = false;
      if (shouldPlay && !reducedMotion.matches && video.paused && !video.ended) {
        void video.play().catch(() => {
          // Native controls remain available if the browser blocks autoplay.
        });
      }
    }, { threshold: [0, 0.4] });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      className="project-video"
      aria-label={label}
      aria-describedby="studio-platform-description"
      poster={studioPlatform.poster}
      width={studioPlatform.width}
      height={studioPlatform.height}
      controls
      muted
      playsInline
      preload="none"
    >
      <source src={studioPlatform.video} type="video/mp4" />
      <a href={studioPlatform.video}>{openVideo}</a>
    </video>
  );
}
