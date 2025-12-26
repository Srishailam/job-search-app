'use client';

import { createContext, useContext, ReactNode, useCallback } from 'react';
import { Job } from '@/types/job';
import { useLocalStorage } from '@/hooks/useLocalStorage';

interface BookmarkContextType {
  bookmarks: Job[];
  addBookmark: (job: Job) => void;
  removeBookmark: (jobHandle: string) => void;
  isBookmarked: (jobHandle: string) => boolean;
  toggleBookmark: (job: Job) => void;
  bookmarkCount: number;
}

const BookmarkContext = createContext<BookmarkContextType | undefined>(undefined);

export function BookmarkProvider({ children }: { children: ReactNode }) {
  const [bookmarks, setBookmarks] = useLocalStorage<Job[]>('bookmarkedJobs', []);

  const addBookmark = useCallback(
    (job: Job) => {
      setBookmarks((prev) => {
        if (prev.some((b) => b.job_handle === job.job_handle)) {
          return prev;
        }
        return [...prev, job];
      });
    },
    [setBookmarks]
  );

  const removeBookmark = useCallback(
    (jobHandle: string) => {
      setBookmarks((prev) => prev.filter((b) => b.job_handle !== jobHandle));
    },
    [setBookmarks]
  );

  const isBookmarked = useCallback(
    (jobHandle: string) => bookmarks.some((b) => b.job_handle === jobHandle),
    [bookmarks]
  );

  const toggleBookmark = useCallback(
    (job: Job) => {
      if (isBookmarked(job.job_handle)) {
        removeBookmark(job.job_handle);
      } else {
        addBookmark(job);
      }
    },
    [isBookmarked, addBookmark, removeBookmark]
  );

  return (
    <BookmarkContext.Provider
      value={{
        bookmarks,
        addBookmark,
        removeBookmark,
        isBookmarked,
        toggleBookmark,
        bookmarkCount: bookmarks.length,
      }}
    >
      {children}
    </BookmarkContext.Provider>
  );
}

export function useBookmarks() {
  const context = useContext(BookmarkContext);
  if (context === undefined) {
    throw new Error('useBookmarks must be used within a BookmarkProvider');
  }
  return context;
}
