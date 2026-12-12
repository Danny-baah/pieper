import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react';

const CONSENT_STORAGE_KEY = 'pieper_cookie_consent_v1';
const CONSENT_VERSION = 1;

export const DEFAULT_CATEGORIES = {
  necessary: true,
  maps: false,
  external: false,
  statistics: false,
};

function readStoredConsent() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !parsed.categories) return null;
    return {
      version: parsed.version || CONSENT_VERSION,
      timestamp: parsed.timestamp || Date.now(),
      categories: {
        necessary: true,
        maps: Boolean(parsed.categories.maps),
        external: Boolean(parsed.categories.external),
        statistics: Boolean(parsed.categories.statistics),
      },
    };
  } catch {
    return null;
  }
}

function writeStoredConsent(categories) {
  const payload = {
    version: CONSENT_VERSION,
    timestamp: Date.now(),
    categories: {
      necessary: true,
      maps: Boolean(categories.maps),
      external: Boolean(categories.external),
      statistics: Boolean(categories.statistics),
    },
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Fallback if localStorage is unavailable
    }
  }
  return payload;
}

const CookieConsentContext = createContext(null);

export function CookieConsentProvider({ children }) {
  const [consent, setConsent] = useState(() => readStoredConsent());
  const [isModalOpen, setIsModalOpen] = useState(() => readStoredConsent() === null);
  const [modalInitialView, setModalInitialView] = useState('overview');

  const hasMadeChoice = consent !== null;

  const commitCategories = useCallback((nextCategories) => {
    const saved = writeStoredConsent(nextCategories);
    setConsent(saved);
    setIsModalOpen(false);
    setModalInitialView('overview');
  }, []);

  const acceptAll = useCallback(() => {
    commitCategories({
      necessary: true,
      maps: true,
      external: true,
      statistics: true,
    });
  }, [commitCategories]);

  const acceptNecessaryOnly = useCallback(() => {
    commitCategories({
      necessary: true,
      maps: false,
      external: false,
      statistics: false,
    });
  }, [commitCategories]);

  const saveSelection = useCallback(
    (categories) => {
      commitCategories({
        ...DEFAULT_CATEGORIES,
        ...categories,
        necessary: true,
      });
    },
    [commitCategories]
  );

  const grantCategory = useCallback(
    (categoryKey) => {
      const base = consent?.categories || DEFAULT_CATEGORIES;
      commitCategories({
        ...base,
        necessary: true,
        [categoryKey]: true,
      });
    },
    [consent, commitCategories]
  );

  const openModal = useCallback((view = 'overview') => {
    setModalInitialView(view);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    if (hasMadeChoice) {
      setIsModalOpen(false);
    }
  }, [hasMadeChoice]);

  // Lock page scrolling while centered cookie modal is open
  useEffect(() => {
    if (!isModalOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && hasMadeChoice) {
        setIsModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModalOpen, hasMadeChoice]);

  const value = useMemo(
    () => ({
      consent,
      categories: consent?.categories || DEFAULT_CATEGORIES,
      hasMadeChoice,
      isModalOpen,
      modalInitialView,
      openModal,
      closeModal,
      acceptAll,
      acceptNecessaryOnly,
      saveSelection,
      grantCategory,
    }),
    [
      consent,
      hasMadeChoice,
      isModalOpen,
      modalInitialView,
      openModal,
      closeModal,
      acceptAll,
      acceptNecessaryOnly,
      saveSelection,
      grantCategory,
    ]
  );

  return (
    <CookieConsentContext.Provider value={value}>
      {children}
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsent() {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) {
    throw new Error('useCookieConsent must be used inside CookieConsentProvider');
  }
  return ctx;
}

