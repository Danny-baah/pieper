import React, { useState, useCallback } from 'react';
import { useContent } from '../hooks/useContent';
import ContactBar from './ContactBar';
import Navbar from './Navbar';
import VideoBackground from './VideoBackground';
import TypewriterHeadline from './TypewriterHeadline';
import ServiceSelectors from './ServiceSelectors';
import ProgressIndicator from './ProgressIndicator';
import ServiceBridge from './ServiceBridge';
import AIBadge from './AIBadge';

export default function Hero() {
  const scenes = useContent('scenes');
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [videoProgress, setVideoProgress] = useState(0);
  const [manualTargetIndex, setManualTargetIndex] = useState(null);

  const activeScene = scenes[activeSceneIndex] || scenes[0];

  const handleSceneChange = useCallback((newIndex) => {
    setActiveSceneIndex(newIndex);
  }, []);

  const handleProgressUpdate = useCallback((prog) => {
    setVideoProgress(prog);
  }, []);

  const handleSelectScene = useCallback((targetIndex) => {
    setManualTargetIndex(targetIndex);
  }, []);

  const handleManualSwitchHandled = useCallback(() => {
    setManualTargetIndex(null);
  }, []);

  return (
    <section className="pieper-hero-section" id="home" aria-label="Hero Präsentation">
      {/* Background Unified Video Stream */}
      <VideoBackground
        activeSceneIndex={activeSceneIndex}
        onSceneChange={handleSceneChange}
        onProgressUpdate={handleProgressUpdate}
        manualTargetIndex={manualTargetIndex}
        onManualSwitchHandled={handleManualSwitchHandled}
      />

      {/* Hinweis: die vier Hero-Sequenzen sind KI-generiert */}
      <AIBadge />

      {/* Top Region: Slim Contact Bar & Seamless Header */}
      <div className="hero-header-wrapper">
        <ContactBar />
        <Navbar />
      </div>

      {/* Hero Content Area aligned to the left matching the reference */}
      <div className="hero-reference-body">
        <div className="hero-story-column">
          <TypewriterHeadline scene={activeScene} />

          {/* Contact Action CTA */}
          <ServiceSelectors />

          {/* Progress Indicator (slim horizontal segments without numbering) */}
          <ProgressIndicator
            activeSceneIndex={activeSceneIndex}
            progress={videoProgress}
            onSelectScene={handleSelectScene}
          />
        </div>
      </div>

      {/* Bottom Service Bridge ("Fußleiste") immediately visible on start page */}
      <ServiceBridge activeServiceCategory={activeScene.serviceCategory} />
    </section>
  );
}
