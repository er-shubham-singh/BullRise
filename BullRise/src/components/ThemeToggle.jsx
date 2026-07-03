"use client";

import React, { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

export const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(false);

  // Synchronize component state with document element theme class
  useEffect(() => {
    const root = window.document.documentElement;
    setIsDark(root.classList.contains('dark'));
  }, []);

  const toggleTheme = () => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2.5 rounded-lg border border-border bg-background hover:bg-background-alt hover:text-primary transition-all duration-200 focus:outline-none cursor-pointer"
      aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      {isDark ? (
        <Sun className="w-5 h-5 text-yellow-500 animate-in spin-in-180 duration-500" />
      ) : (
        <Moon className="w-5 h-5 text-text-desc hover:text-primary animate-in spin-in-180 duration-500" />
      )}
    </button>
  );
};
export default ThemeToggle;
