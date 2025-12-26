'use client';

import { Heart } from 'lucide-react';
import { Button } from '@/components/ui';
import { useBookmarks } from '@/contexts';
import { Job } from '@/types/job';
import { cn } from '@/lib/utils';

interface BookmarkButtonProps {
  job: Job;
  size?: 'sm' | 'md' | 'lg';
}

export function BookmarkButton({ job, size = 'md' }: BookmarkButtonProps) {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const bookmarked = isBookmarked(job.job_handle);

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={(e) => {
        e.stopPropagation();
        toggleBookmark(job);
      }}
      className={cn('h-8 w-8', bookmarked && 'text-red-500 hover:text-red-600')}
    >
      <Heart className={cn('h-4 w-4', bookmarked && 'fill-current')} />
    </Button>
  );
}
