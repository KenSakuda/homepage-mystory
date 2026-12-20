"use client";

import { useEffect, useRef } from "react";

export default function ViewportVideo({ className }: { className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let manuallyPaused = false;
    let observerPaused = false;
    let ended = false;

    // 無音での自動再生。再生後はユーザーの音量操作を上書きしない。
    video.muted = true;

    const onPause = () => {
      if (observerPaused) {
        observerPaused = false;
      } else if (!video.ended) {
        manuallyPaused = true;
      }
    };
    const onPlay = () => {
      manuallyPaused = false;
      ended = false;
    };
    const onEnded = () => {
      ended = true;
    };

    const syncPlayback = () => {
      if (!inView || document.hidden) {
        if (!video.paused) {
          observerPaused = true;
          video.pause();
        }
        return;
      }
      if (
        motion.matches ||
        manuallyPaused ||
        ended ||
        video.ended ||
        !video.paused
      )
        return;
      // 自動再生がブラウザで制限された場合も標準コントロールから再生できる。
      void video.play().catch(() => {});
    };

    video.addEventListener("pause", onPause);
    video.addEventListener("play", onPlay);
    video.addEventListener("ended", onEnded);
    document.addEventListener("visibilitychange", syncPlayback);

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting && entry.intersectionRatio >= 0.4;
        syncPlayback();
      },
      { threshold: [0, 0.4] },
    );
    observer.observe(video);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("play", onPlay);
      video.removeEventListener("ended", onEnded);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className={className}
      controls
      muted
      playsInline
      preload="none"
      poster="/renewal/philosophy-poster.jpg"
      aria-label="MyStoryのコンセプトムービー（36秒、音楽・画面内テキスト付き）"
    >
      <source src="/renewal/philosophy.mp4" type="video/mp4" />
      <track
        kind="captions"
        src="/renewal/philosophy.vtt"
        srcLang="ja"
        label="日本語"
      />
      お使いのブラウザは動画再生に対応していません。
    </video>
  );
}
