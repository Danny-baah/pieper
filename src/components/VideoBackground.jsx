import React, { useRef, useEffect, useState } from 'react';
import { useContent } from '../hooks/useContent';

export default function VideoBackground({
  activeSceneIndex,
  onSceneChange,
  onProgressUpdate,
  manualTargetIndex,
  onManualSwitchHandled,
}) {
  const SCENES = useContent('scenes');
  const videoRefs = useRef([]);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 768px)').matches : false
  );

  // Switch cleanly between desktop (16:9) and mobile (9:16) hero videos
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mediaQuery = window.matchMedia('(max-width: 768px)');
    const handleChange = (event) => setIsMobile(event.matches);

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Handle manual scene jump from progress segments
  useEffect(() => {
    if (manualTargetIndex !== null && manualTargetIndex !== undefined) {
      const clampedIndex = Math.max(0, Math.min(manualTargetIndex, SCENES.length - 1));
      const targetVideo = videoRefs.current[clampedIndex];
      if (targetVideo) {
        try {
          targetVideo.currentTime = 0;
        } catch {
          // Video metadata not yet loaded
        }
        targetVideo.play().catch(() => {});
      }
      onSceneChange(clampedIndex);
      onProgressUpdate(0);
      onManualSwitchHandled();
    }
  }, [manualTargetIndex, onSceneChange, onProgressUpdate, onManualSwitchHandled]);

  // Synchronize playback across the 4 preloaded video clips
  useEffect(() => {
    const resetTimers = [];

    videoRefs.current.forEach((video, idx) => {
      if (!video) return;

      if (idx === activeSceneIndex) {
        video.muted = true;
        // Wenn video noch preload="none" hatte, jetzt auf auto setzen (löst Loading aus)
        if (video.preload !== 'auto') video.preload = 'auto';
        try {
          video.currentTime = 0;
        } catch {
          // Video metadata not yet loaded
        }
        video.play().catch((err) => {
          console.warn('Autoplay prevented:', err);
        });
        // Nächstes Video im Voraus vorbereiten (metadata)
        const nextVideo = videoRefs.current[(idx + 1) % SCENES.length];
        if (nextVideo && nextVideo.preload === 'none') {
          nextVideo.preload = 'metadata';
        }
      } else {
        const timer = setTimeout(() => {
          video.pause();
          try {
            video.currentTime = 0;
          } catch {
            // Video metadata not yet loaded
          }
        }, 280);
        resetTimers.push(timer);
      }
    });

    return () => {
      resetTimers.forEach((t) => clearTimeout(t));
    };
  }, [activeSceneIndex, isMobile]);

  const handleTimeUpdate = (idx) => (e) => {
    if (idx !== activeSceneIndex) return;
    const video = e.currentTarget;
    if (!video || !video.duration) return;

    const progress = Math.min(Math.max(video.currentTime / video.duration, 0), 1);
    onProgressUpdate(progress);
  };

  const handleEnded = (idx) => () => {
    if (idx !== activeSceneIndex) return;
    const nextIndex = (activeSceneIndex + 1) % SCENES.length;
    onProgressUpdate(0);
    onSceneChange(nextIndex);
  };

  const handleCanPlay = (idx) => (e) => {
    if (idx !== activeSceneIndex) return;
    const video = e.currentTarget;
    if (video.paused) {
      video.muted = true;
      video.play().catch(() => {});
    }
  };

  // Still-image scenes advance on a fixed timer so the hero loops uniformly with the videos.
  useEffect(() => {
    const scene = SCENES[activeSceneIndex];
    if (!scene || !scene.stillImage) return undefined;
    const STILL_DURATION_MS = 7500;
    const startedAt = performance.now();
    const tick = () => {
      const elapsed = performance.now() - startedAt;
      const ratio = Math.min(elapsed / STILL_DURATION_MS, 1);
      onProgressUpdate(ratio);
      if (ratio >= 1) {
        const nextIndex = (activeSceneIndex + 1) % SCENES.length;
        onProgressUpdate(0);
        onSceneChange(nextIndex);
        return;
      }
      rafId = requestAnimationFrame(tick);
    };
    let rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeSceneIndex, SCENES, onProgressUpdate, onSceneChange]);

  return (
    <div className="hero-video-container" aria-hidden="true">
      {SCENES.map((scene, idx) => {
        const isActive = idx === activeSceneIndex;
        const objectPosition = isMobile
          ? scene.mobileObjectPosition || 'center center'
          : scene.objectPosition || 'center center';

        // Still-image scene (no video rendering)
        if (scene.stillImage) {
          return (
            <img
              key={scene.id}
              src={scene.stillImage}
              alt=""
              className={`hero-video-continuous hero-still-image ${isActive ? 'is-active' : ''}`}
              style={{ objectPosition }}
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
          );
        }

        const src = isMobile && scene.mobileVideoSrc ? scene.mobileVideoSrc : scene.videoSrc;
        return (
          <video
            key={scene.id}
            ref={(el) => {
              videoRefs.current[idx] = el;
            }}
            src={src}
            className={`hero-video-continuous ${isActive ? 'is-active' : ''}`}
            style={{ objectPosition }}
            muted
            playsInline
            autoPlay={idx === 0}
            preload={idx === 0 ? 'auto' : idx === 1 ? 'metadata' : 'none'}
            onCanPlay={handleCanPlay(idx)}
            onTimeUpdate={handleTimeUpdate(idx)}
            onEnded={handleEnded(idx)}
          />
        );
      })}

      {/* Cinematic Overlays matching the reference image */}
      <div className="hero-reference-gradient" />
    </div>
  );
}
