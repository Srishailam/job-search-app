'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Loader2, SearchX, Bookmark } from 'lucide-react';
import { JobCard } from '@/components/JobCard';
import { JobDetailModal } from '@/components/JobDetailModal';
import { useSearch, useBookmarks } from '@/contexts';
import { Job } from '@/types/job';
import { Button } from '@/components/ui';

interface JobListProps {
  showBookmarksOnly?: boolean;
}

export function JobList({ showBookmarksOnly = false }: JobListProps) {
  const { jobs, loading, loadingMore, error, totalCount, hasMore, loadMore } = useSearch();
  const { bookmarks } = useBookmarks();
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadMoreRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (loading || loadingMore || showBookmarksOnly) return;
      if (observerRef.current) observerRef.current.disconnect();
      observerRef.current = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && hasMore) loadMore();
        },
        { threshold: 0.1, rootMargin: '100px' }
      );
      if (node) observerRef.current.observe(node);
    },
    [loading, loadingMore, hasMore, loadMore, showBookmarksOnly]
  );

  useEffect(() => {
    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, []);

  const displayJobs = showBookmarksOnly ? bookmarks || [] : jobs || [];

  if (loading && !showBookmarksOnly && (!jobs || jobs.length === 0)) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
        <p className="text-muted-foreground">Loading opportunities...</p>
      </div>
    );
  }

  if (error && !showBookmarksOnly) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
          <SearchX className="h-8 w-8 text-destructive" />
        </div>
        <h3 className="font-semibold mb-2">Something went wrong</h3>
        <p className="text-sm text-muted-foreground mb-4 max-w-sm">{error}</p>
        <Button onClick={() => window.location.reload()}>Try Again</Button>
      </div>
    );
  }

  if (displayJobs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
          {showBookmarksOnly ? (
            <Bookmark className="h-8 w-8 text-muted-foreground" />
          ) : (
            <SearchX className="h-8 w-8 text-muted-foreground" />
          )}
        </div>
        <h3 className="font-semibold mb-2">
          {showBookmarksOnly ? 'No saved jobs yet' : 'No jobs found'}
        </h3>
        <p className="text-sm text-muted-foreground max-w-sm">
          {showBookmarksOnly
            ? 'Save jobs by clicking the heart icon.'
            : 'Try adjusting your search or filters.'}
        </p>
      </div>
    );
  }

  return (
    <>
      {/* List Layout */}
      <div className="space-y-0">
        {displayJobs.map((job, index) => (
          <JobCard
            key={`${job.job_handle}-${index}`}
            job={job}
            onClick={() => setSelectedJob(job)}
          />
        ))}
      </div>

      {/* Load more */}
      {!showBookmarksOnly && hasMore && (
        <div ref={loadMoreRef} className="flex justify-center py-8">
          {loadingMore && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Loader2 className="h-5 w-5 animate-spin" />
              <span className="text-sm">Loading more...</span>
            </div>
          )}
        </div>
      )}

      {!showBookmarksOnly && !hasMore && jobs && jobs.length > 0 && (
        <p className="text-center text-sm text-muted-foreground py-8">You've reached the end</p>
      )}

      <JobDetailModal
        job={selectedJob}
        isOpen={!!selectedJob}
        onClose={() => setSelectedJob(null)}
      />
    </>
  );
}
