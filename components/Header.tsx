'use client';

import { Briefcase, Search, Bookmark } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useBookmarks } from '@/contexts';
import { cn } from '@/lib/utils';

interface HeaderProps {
  activeView: 'search' | 'saved';
  onViewChange: (view: 'search' | 'saved') => void;
}

export function Header({ activeView, onViewChange }: HeaderProps) {
  const { bookmarkCount } = useBookmarks();

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="w-full flex justify-center">
        <div className="w-full max-w-4xl px-6">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-primary flex items-center justify-center shadow-sm">
                <Briefcase className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-semibold tracking-tight">JobSearch</span>
            </div>

            {/* Navigation Tabs */}
            <nav className="flex items-center">
              <div className="flex bg-muted/50 rounded-full p-1 gap-1">
                <button
                  onClick={() => onViewChange('search')}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                    activeView === 'search'
                      ? 'bg-background text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  <Search className="h-4 w-4" />
                  <span>Explore</span>
                </button>
                <button
                  onClick={() => onViewChange('saved')}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                    activeView === 'saved'
                      ? 'bg-background text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  <Bookmark className="h-4 w-4" />
                  <span>Saved</span>
                  {bookmarkCount > 0 && (
                    <span className="ml-1 inline-flex items-center justify-center h-5 min-w-5 px-1.5 text-xs font-medium bg-primary/10 text-primary rounded-full">
                      {bookmarkCount}
                    </span>
                  )}
                </button>
              </div>
            </nav>

            {/* Right section */}
            <div className="flex items-center">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
