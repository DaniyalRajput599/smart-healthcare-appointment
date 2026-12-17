import React from 'react';
import { Languages } from 'lucide-react';
import { useUIStore } from '../../stores/uiStore';
import { Button } from '../ui/Button';

export const LanguageSwitcher: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { language, setLanguage } = useUIStore();

  const handleToggle = () => {
    const nextLang = language === 'en' ? 'ur' : 'en';
    setLanguage(nextLang);
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleToggle}
      className={`rounded-xl border-border bg-card hover:bg-muted text-xs font-semibold gap-1.5 h-9 px-2.5 ${className}`}
      title="Switch Language (English / اردو)"
      aria-label="Switch language"
    >
      <Languages className="h-3.5 w-3.5 text-primary" />
      <span>{language === 'en' ? 'اردو' : 'English'}</span>
    </Button>
  );
};
