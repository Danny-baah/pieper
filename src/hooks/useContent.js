/**
 * useContent — convenience hook for reading content from ContentContext.
 *
 * Usage:
 *   const about = useContent('about');         // → content.about
 *   const all   = useContent();                 // → full content tree
 *   const { isPreview } = useContentMeta();     // → preview flag
 */
import { useContext } from 'react';
import { ContentContext } from '../context/ContentContext';

export function useContent(section) {
  const { content } = useContext(ContentContext);
  if (section == null) return content;
  return content[section];
}

export function useContentMeta() {
  const { isPreview, updateContent } = useContext(ContentContext);
  return { isPreview, updateContent };
}
