'use client';

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  ReactNode,
  useRef,
} from 'react';
import { Job, JobSearchResponse, SearchFilters, DEFAULT_FILTERS } from '@/types/job';
import { searchJobs } from '@/lib/api';
import { useDebounce } from '@/hooks/useDebounce';

interface SearchContextType {
  jobs: Job[];
  loading: boolean;
  loadingMore: boolean;
  error: string | null;
  totalCount: number;
  hasMore: boolean;
  filters: SearchFilters;
  updateFilters: (newFilters: Partial<SearchFilters>) => void;
  resetFilters: () => void;
  loadMore: () => void;
  refresh: () => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export function SearchProvider({ children }: { children: ReactNode }) {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [filters, setFilters] = useState<SearchFilters>(DEFAULT_FILTERS);
  const isInitialLoad = useRef(true);

  const debouncedFilters = useDebounce(filters, 500);

  const hasMore = filters.page < totalPages;

  const fetchJobs = useCallback(async (searchFilters: SearchFilters, append: boolean = false) => {
    if (append) {
      setLoadingMore(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const response: JobSearchResponse = await searchJobs(searchFilters);

      if (append) {
        setJobs((prev) => [...prev, ...response.result]);
      } else {
        setJobs(response.result);
      }

      setTotalCount(response.count);
      setTotalPages(response.pages);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch jobs');
      if (!append) {
        setJobs([]);
      }
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  // Initial load and filter changes (reset to page 1)
  useEffect(() => {
    if (isInitialLoad.current) {
      isInitialLoad.current = false;
      fetchJobs(debouncedFilters, false);
    } else if (debouncedFilters.page === 1) {
      fetchJobs(debouncedFilters, false);
    }
  }, [debouncedFilters, fetchJobs]);

  const updateFilters = useCallback((newFilters: Partial<SearchFilters>) => {
    setFilters((prev) => ({
      ...prev,
      ...newFilters,
      page: 1, // Always reset to page 1 when filters change
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const loadMore = useCallback(() => {
    if (loadingMore || !hasMore) return;

    const nextPage = filters.page + 1;
    setFilters((prev) => ({ ...prev, page: nextPage }));
    fetchJobs({ ...filters, page: nextPage }, true);
  }, [filters, loadingMore, hasMore, fetchJobs]);

  const refresh = useCallback(() => {
    setFilters((prev) => ({ ...prev, page: 1 }));
    fetchJobs({ ...filters, page: 1 }, false);
  }, [fetchJobs, filters]);

  return (
    <SearchContext.Provider
      value={{
        jobs,
        loading,
        loadingMore,
        error,
        totalCount,
        hasMore,
        filters,
        updateFilters,
        resetFilters,
        loadMore,
        refresh,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const context = useContext(SearchContext);
  if (context === undefined) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
}
