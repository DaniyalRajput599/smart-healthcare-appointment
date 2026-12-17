import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useUIStore } from '../../stores/uiStore';
import { Button } from '../ui/Button';

export const ThemeToggle: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { theme, toggleTheme } = useUIStore();
  const isDark = theme === 'dark';

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      className={`relative overflow-hidden rounded-xl border-border bg-card hover:bg-muted text-foreground transition-all duration-300 ${className}`}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-label="Toggle theme"
    >
      <Sun
        className={`h-4 w-4 transition-all duration-300 ${
          isDark ? 'scale-0 -rotate-90' : 'scale-100 rotate-0 text-amber-500'
        }`}
      />
      <Moon
        className={`absolute h-4 w-4 transition-all duration-300 ${
          isDark ? 'scale-100 rotate-0 text-teal-400' : 'scale-0 rotate-90'
        }`}
      />
    </Button>
  );
};
