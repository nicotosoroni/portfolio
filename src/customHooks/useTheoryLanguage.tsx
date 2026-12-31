import { useState } from 'react';
import type { TheoryLanguage } from '../pages/Theory/localizedTheory';

const STORAGE_KEY = 'theory-language';

// Storage access can throw when the browser blocks it
const readStoredLanguage = (): TheoryLanguage => {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'es';
  } catch {
    return 'es';
  }
};

export const useTheoryLanguage = () => {
  const [language, setLanguage] = useState<TheoryLanguage>(readStoredLanguage);

  const changeLanguage = (next: TheoryLanguage) => {
    setLanguage(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The choice still applies until the view unmounts
    }
  };

  return { language, changeLanguage };
};
