'use client';

import { useEffect } from 'react';

export function ThemeInit() {
  useEffect(() => {
    try {
      const theme = localStorage.getItem('nayym-theme');
      if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else if (theme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
      } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.setAttribute('data-theme', 'dark');
      }
    } catch {
      // ignore
    }
  }, []);

  return null;
}
