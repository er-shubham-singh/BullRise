// Bullrise Color Theme Configuration
// Maps JavaScript variables to CSS Custom Properties (defined in globals.css)
// This pattern enables global light and dark mode styling dynamically.

export const colors = {
  // Brand Primary: Vibrant Electric Blue
  primary: {
    DEFAULT: 'var(--primary)',
    hover: 'var(--primary-hover)',
    light: 'var(--primary-light)',
    dark: 'var(--primary-dark)',
  },
  
  // Brand Secondary: Corporate Slate / Dark Elements
  secondary: {
    DEFAULT: 'var(--secondary)',
    hover: 'var(--secondary-hover)',
    light: 'var(--secondary-light)',
  },
  
  // UI Backgrounds
  background: {
    DEFAULT: 'var(--background)',      // Main container / body background
    alt: 'var(--background-alt)',      // Alternating section colors
    card: 'var(--background-card)',    // Individual card components
  },
  
  // Typography
  text: {
    main: 'var(--text-main)',          // Heading/Hero texts
    desc: 'var(--text-desc)',          // Standard paragraph text
    muted: 'var(--text-muted)',        // Placeholders and captions
    white: 'var(--text-white)',        // Static white text on dark panels
  },
  
  // Borders and Dividers
  border: {
    DEFAULT: 'var(--border)',          // Panel outline borders
    light: 'var(--border-light)',      // Divider line borders
  }
};
