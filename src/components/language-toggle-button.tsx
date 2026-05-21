
'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/language-context';
import { Languages } from 'lucide-react';

export function LanguageToggleButton() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <Button
      suppressHydrationWarning
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      className="gap-2 text-sm font-medium"
    >
      <Languages className="h-4 w-4" />
      {language === 'en' ? 'عربي' : 'English'}
    </Button>
  );
}
