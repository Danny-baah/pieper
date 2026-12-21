/**
 * ContentContext — serves `content.json` to all components and, when launched
 * in preview mode, listens for live updates from the Pieper dashboard.
 *
 * Preview-mode activation:
 *   - Open the site with `?preview=1` in the URL
 *   - The dashboard posts updates via `window.opener.postMessage({ ... })`
 *     or to the preview iframe via `iframeRef.contentWindow.postMessage({...})`
 *
 * Expected message shape:
 *   { type: 'pieper-content-update', content: { ...full content tree... } }
 *
 * The preview window also announces itself once it's ready:
 *   { type: 'pieper-preview-ready' }
 */
import React, { createContext, useEffect, useMemo, useRef, useState } from 'react';
import defaultContent from '../data/content.json';

export const ContentContext = createContext({
  content: defaultContent,
  isPreview: false,
  updateContent: () => {},
});

function isPreviewMode() {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  if (params.get('preview') === '1') return true;
  // Also honour a hash-based flag so you can enable preview via bookmark.
  if (window.location.hash === '#preview') return true;
  return false;
}

export function ContentProvider({ children }) {
  const [content, setContent] = useState(defaultContent);
  const [isPreview] = useState(() => isPreviewMode());
  const flashTimer = useRef(null);

  useEffect(() => {
    if (!isPreview || typeof window === 'undefined') return;

    const handler = (event) => {
      const data = event && event.data;
      if (!data || typeof data !== 'object') return;
      if (data.type !== 'pieper-content-update') return;
      if (!data.content || typeof data.content !== 'object') return;

      setContent(data.content);

      // Visual flash cue so the editor sees that the update landed.
      document.body.classList.add('pieper-preview-flash');
      if (flashTimer.current) clearTimeout(flashTimer.current);
      flashTimer.current = setTimeout(() => {
        document.body.classList.remove('pieper-preview-flash');
      }, 450);
    };

    window.addEventListener('message', handler);

    // Tell the dashboard that this preview window is ready to receive updates.
    const announceReady = () => {
      const payload = { type: 'pieper-preview-ready', timestamp: Date.now() };
      if (window.opener) {
        try { window.opener.postMessage(payload, '*'); } catch { /* opener closed */ }
      }
      if (window.parent && window.parent !== window) {
        try { window.parent.postMessage(payload, '*'); } catch { /* cross-origin */ }
      }
    };
    announceReady();

    return () => {
      window.removeEventListener('message', handler);
      if (flashTimer.current) clearTimeout(flashTimer.current);
    };
  }, [isPreview]);

  const value = useMemo(
    () => ({ content, isPreview, updateContent: setContent }),
    [content, isPreview]
  );

  return (
    <ContentContext.Provider value={value}>
      {children}
      {isPreview ? <PreviewBadge /> : null}
    </ContentContext.Provider>
  );
}

/** Small floating badge visible only in preview mode. */
function PreviewBadge() {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: 'fixed',
        bottom: 16,
        left: 16,
        zIndex: 999999,
        padding: '8px 14px',
        background: '#dc2626',
        color: '#fff',
        fontSize: 12,
        fontWeight: 700,
        letterSpacing: 0.4,
        borderRadius: 999,
        boxShadow: '0 6px 20px rgba(0,0,0,0.25)',
        fontFamily: 'Inter, system-ui, sans-serif',
        pointerEvents: 'none',
      }}
    >
      VORSCHAU-MODUS · Live-Updates aktiv
    </div>
  );
}
