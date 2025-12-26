'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import {
  Tag,
  FilterOptions,
  FALLBACK_SKILLS,
  FALLBACK_LOCATIONS,
  FALLBACK_SENIORITY,
} from '@/types/job';

interface FilterOptionsContextType {
  options: FilterOptions;
  loading: boolean;
  error: string | null;
  searchSkills: (query: string) => Promise<Tag[]>;
  searchLocations: (query: string) => Promise<Tag[]>;
}

// Convert fallback arrays to Tag format
const fallbackSkillTags: Tag[] = FALLBACK_SKILLS.map((name, i) => ({
  name,
  category: 'skill' as const,
  num_used: 10000 - i * 100,
}));

const fallbackLocationTags: Tag[] = FALLBACK_LOCATIONS.map((name, i) => ({
  name,
  category: 'location' as const,
  num_used: 100000 - i * 1000,
}));

const fallbackSeniorityTags: Tag[] = FALLBACK_SENIORITY.map((name, i) => ({
  name,
  category: 'seniority' as const,
  num_used: 50000 - i * 1000,
}));

const defaultOptions: FilterOptions = {
  skills: fallbackSkillTags,
  locations: fallbackLocationTags,
  seniority: fallbackSeniorityTags,
  focus: [],
};

const FilterOptionsContext = createContext<FilterOptionsContextType>({
  options: defaultOptions,
  loading: true,
  error: null,
  searchSkills: async () => [],
  searchLocations: async () => [],
});

export function FilterOptionsProvider({ children }: { children: ReactNode }) {
  const [options, setOptions] = useState<FilterOptions>(defaultOptions);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch initial filter options
  useEffect(() => {
    async function fetchAllOptions() {
      try {
        setLoading(true);
        setError(null);

        // Fetch all categories in parallel
        const [skillsRes, locationsRes, seniorityRes] = await Promise.all([
          fetch('/api/tags?categories=focus%2Bskill'),
          fetch('/api/tags?categories=location'),
          fetch('/api/tags?categories=seniority'),
        ]);

        if (!skillsRes.ok || !locationsRes.ok || !seniorityRes.ok) {
          throw new Error('Failed to fetch filter options');
        }

        const [skillsData, locationsData, seniorityData]: [Tag[], Tag[], Tag[]] = await Promise.all(
          [skillsRes.json(), locationsRes.json(), seniorityRes.json()]
        );

        // Separate skills and focus from the combined response
        const skills = skillsData.filter((tag) => tag.category === 'skill');
        const focus = skillsData.filter((tag) => tag.category === 'focus');

        setOptions({
          skills,
          focus,
          locations: locationsData,
          seniority: seniorityData,
        });
      } catch (err) {
        console.error('Error fetching filter options:', err);
        setError(err instanceof Error ? err.message : 'Failed to load filter options');
        // Keep default/fallback options on error
        setOptions(defaultOptions);
      } finally {
        setLoading(false);
      }
    }

    fetchAllOptions();
  }, []);

  // Search skills dynamically
  const searchSkills = useCallback(
    async (query: string): Promise<Tag[]> => {
      if (!query.trim()) {
        return options.skills.slice(0, 20);
      }

      try {
        const response = await fetch(`/api/tags?categories=skill&q=${encodeURIComponent(query)}`);
        if (!response.ok) throw new Error('Search failed');
        return response.json();
      } catch (err) {
        console.error('Error searching skills:', err);
        // Fallback to local filtering
        return options.skills.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()));
      }
    },
    [options.skills]
  );

  // Search locations dynamically
  const searchLocations = useCallback(
    async (query: string): Promise<Tag[]> => {
      if (!query.trim()) {
        return options.locations.slice(0, 20);
      }

      try {
        const response = await fetch(
          `/api/tags?categories=location&q=${encodeURIComponent(query)}`
        );
        if (!response.ok) throw new Error('Search failed');
        return response.json();
      } catch (err) {
        console.error('Error searching locations:', err);
        // Fallback to local filtering
        return options.locations.filter((l) => l.name.toLowerCase().includes(query.toLowerCase()));
      }
    },
    [options.locations]
  );

  return (
    <FilterOptionsContext.Provider
      value={{ options, loading, error, searchSkills, searchLocations }}
    >
      {children}
    </FilterOptionsContext.Provider>
  );
}

export function useFilterOptions() {
  const context = useContext(FilterOptionsContext);
  if (!context) {
    throw new Error('useFilterOptions must be used within a FilterOptionsProvider');
  }
  return context;
}
