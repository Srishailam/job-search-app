'use client';

import { useState } from 'react';
import { Header } from '@/components/Header';
import { FilterBar } from '@/components/FilterBar';
import { JobList } from '@/components/JobList';

export default function Home() {
  const [activeView, setActiveView] = useState<'search' | 'saved'>('search');

  return (
    <div className="min-h-screen w-full bg-slate-100 dark:bg-slate-950">
      {/* Header with navigation */}
      <Header activeView={activeView} onViewChange={setActiveView} />

      {/* Filter Bar (sticky) - only show on search view */}
      {activeView === 'search' && <FilterBar />}

      {/* Main content */}
      <div className="w-full flex justify-center">
        <main className="w-full max-w-4xl px-6 py-8">
          {/* Page Title for Saved view */}
          {activeView === 'saved' && (
            <div className="mb-6">
              <h1 className="text-2xl font-bold">Saved Jobs</h1>
              <p className="text-muted-foreground mt-1">Jobs you&apos;ve bookmarked for later</p>
            </div>
          )}

          {/* Job list */}
          <JobList showBookmarksOnly={activeView === 'saved'} />
        </main>
      </div>
    </div>
  );
}
