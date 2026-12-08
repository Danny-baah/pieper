import React, { useRef, useEffect } from 'react';
import { SCENES } from '../config/scenes';

export default function VideoBackground({
  activeSceneIndex,
  onSceneChange,
  onProgressUpdate,
  manualTargetIndex,
  onManualSwitchHandled,
}) {
  const videoRefs = useRef([]);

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
        try {
          video.currentTime = 0;
        } catch {
          // Video metadata not yet loaded
        }
        video.play().catch((err) => {
          console.warn('Autoplay prevented:', err);
        });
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
  }, [activeSceneIndex]);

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

  return (
    <div className="hero-video-container" aria-hidden="true">
      {SCENES.map((scene, idx) => {
        const isActive = idx === activeSceneIndex;
        return (
          <video
            key={scene.id}
            ref={(el) => {
              videoRefs.current[idx] = el;
            }}
            src={scene.videoSrc}
            className={`hero-video-continuous ${isActive ? 'is-active' : ''}`}
            style={{ objectPosition: scene.objectPosition || 'center center' }}
            muted
            playsInline
            autoPlay={idx === 0}
            preload="auto"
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
