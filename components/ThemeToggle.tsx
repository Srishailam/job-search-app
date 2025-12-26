'use client';

import { Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui';
import { useTheme } from '@/contexts';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button variant="ghost" size="icon" onClick={toggleTheme}>
      {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </Button>
  );
}
