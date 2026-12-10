import React from 'react';
import { Sparkles } from 'lucide-react';

/**
 * AIBadge — kleines Overlay-Symbol statt "KI-generiert"-Text.
 *
 * - Sparkles-Icon aus Lucide als das vereinbarte Symbol
 * - title + aria-label erklären dem Nutzer/Screenreader, dass es sich
 *   um KI-generierte Medien handelt (Rechtssicherheit nach KI-VO,
 *   da das Symbol allein nicht selbsterklärend ist).
 * - `inline` positioniert flach im Textfluss statt absolut.
 */
export default function AIBadge({ inline = false, size = 14 }) {
  return (
    <span
      className={`ki-badge${inline ? ' ki-badge-inline' : ''}`}
      title="KI-generiert"
      aria-label="KI-generiertes Medium"
      role="img"
    >
      <Sparkles size={size} strokeWidth={2.2} aria-hidden="true" />
    </span>
  );
}
