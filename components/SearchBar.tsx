'use client';

import { useState, useCallback, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Badge, Button } from '@/components/ui';
import { useSearch, useFilterOptions } from '@/contexts';

interface SearchBarProps {
  onFilterClick?: () => void;
}

export function SearchBar({ onFilterClick }: SearchBarProps) {
  const { filters, updateFilters } = useSearch();
  const { options } = useFilterOptions();
  const [inputValue, setInputValue] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Get top skills for suggestions
  const popularSkills = useMemo(() => {
    return options.skills.slice(0, 20).map((s) => s.name);
  }, [options.skills]);

  const filteredSuggestions = popularSkills.filter(
    (skill) =>
      skill.toLowerCase().includes(inputValue.toLowerCase()) && !filters.skills.includes(skill)
  );

  const addSkill = useCallback(
    (skill: string) => {
      if (!filters.skills.includes(skill)) {
        updateFilters({ skills: [...filters.skills, skill] });
      }
      setInputValue('');
      setShowSuggestions(false);
    },
    [filters.skills, updateFilters]
  );

  const removeSkill = useCallback(
    (skill: string) => {
      updateFilters({ skills: filters.skills.filter((s) => s !== skill) });
    },
    [filters.skills, updateFilters]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      addSkill(inputValue.trim());
    }
  };

  return (
    <div className="flex items-center gap-3">
      {/* Filter button */}
      <Button variant="outline" size="icon" className="shrink-0 h-11 w-11" onClick={onFilterClick}>
        <SlidersHorizontal className="h-4 w-4" />
      </Button>

      {/* Search input */}
      <div className="relative flex-1 max-w-xl">
        <div className="flex items-center gap-2 pl-5 pr-2 py-2 rounded-full border-2 border-primary/40 bg-background focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all">
          <input
            type="text"
            placeholder="Type to search"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground text-sm"
          />
          <button
            type="button"
            onClick={() => inputValue.trim() && addSkill(inputValue.trim())}
            className="shrink-0 w-10 h-10 rounded-full bg-primary hover:bg-primary/90 flex items-center justify-center transition-colors"
          >
            <Search className="h-5 w-5 text-primary-foreground" />
          </button>
        </div>

        {showSuggestions && (
          <div className="absolute top-full left-0 right-0 mt-2 z-50 bg-popover border border-border/50 rounded-2xl shadow-xl overflow-hidden max-h-80 overflow-y-auto">
            {(inputValue
              ? filteredSuggestions
              : popularSkills.filter((s) => !filters.skills.includes(s))
            ).map((skill) => (
              <button
                key={skill}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => addSkill(skill)}
                className="w-full px-5 py-4 text-left text-sm hover:bg-accent transition-colors flex items-center gap-3"
              >
                <Search className="h-4 w-4 text-muted-foreground" />
                <span>{skill}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Active skill filters */}
      {filters.skills.length > 0 && (
        <div className="hidden md:flex flex-wrap gap-2">
          {filters.skills.map((skill) => (
            <Badge
              key={skill}
              variant="secondary"
              className="gap-1 pr-1 cursor-pointer hover:bg-secondary/80"
              onClick={() => removeSkill(skill)}
            >
              {skill}
              <X className="h-3 w-3" />
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
