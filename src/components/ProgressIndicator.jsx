import React from 'react';
import { useContent } from '../hooks/useContent';

export default function ProgressIndicator({ activeSceneIndex, progress, onSelectScene }) {
  const SCENES = useContent('scenes');
  return (
    <div
      className="reference-progress-row"
      role="region"
      aria-label="Szenenfortschritt"
    >
      {/* Slim Horizontal Progress Segments (no numeric counter per client request) */}
      <div className="reference-segments-track">
        {SCENES.map((scene, idx) => {
          const isActive = idx === activeSceneIndex;
          let fillWidth = '0%';

          if (isActive) {
            fillWidth = `${Math.min(Math.max(progress * 100, 0), 100)}%`;
          } else if (idx < activeSceneIndex) {
            fillWidth = '100%';
          } else {
            fillWidth = '0%';
          }

          return (
            <button
              key={scene.id}
              type="button"
              className={`reference-segment-btn ${isActive ? 'active' : ''}`}
              onClick={() => onSelectScene(idx)}
              aria-label={`Zu Szene ${idx + 1} (${scene.serviceCategory}) springen`}
              aria-current={isActive ? 'true' : undefined}
            >
              <div className="reference-segment-track">
                <div 
                  className={`reference-segment-fill ${isActive ? 'active-fill' : ''}`}
                  style={{ width: fillWidth }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
