import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
const systemTheme = (): Theme => (systemDark.matches ? 'dark' : 'light');

// Storage can throw when the browser blocks site data; the toggle still works.
function readChoice(): Theme | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch {
    return null;
  }
}

function saveChoice(choice: Theme | null) {
  try {
    if (choice) localStorage.setItem(STORAGE_KEY, choice);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Not saved; the choice lasts until the page is closed.
  }
}

/** Follows the system theme unless the visitor picked the other one. */
export function useTheme() {
  const [system, setSystem] = useState(systemTheme);
  const [choice, setChoice] = useState(readChoice);
  const theme = choice ?? system;

  useEffect(() => {
    const update = () => setSystem(systemTheme());
    systemDark.addEventListener('change', update);
    return () => systemDark.removeEventListener('change', update);
  }, []);

  // index.html sets this before first paint; keep it in sync afterwards.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    // Toggling back to the system theme goes back to following it.
    const nextChoice = next === system ? null : next;
    setChoice(nextChoice);
    saveChoice(nextChoice);
  };

  return { theme, toggleTheme };
}
