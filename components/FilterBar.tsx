'use client';

import { useState, useCallback, useMemo } from 'react';
import { Search, X, Loader2 } from 'lucide-react';
import { useSearch, useFilterOptions } from '@/contexts';
import { Tag } from '@/types/job';

// Format large numbers (e.g., 37984 -> "37.9k")
function formatCount(num: number): string {
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
  }
  return num.toString();
}

export function FilterBar() {
  const { filters, updateFilters, resetFilters, totalCount } = useSearch();
  const { options, loading: optionsLoading } = useFilterOptions();
  const [inputValue, setInputValue] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Get top skills (sorted by usage, limited to 20)
  const topSkills = useMemo(() => {
    return options.skills.sort((a, b) => b.num_used - a.num_used).slice(0, 20);
  }, [options.skills]);

  // Get top locations (sorted by usage, limited to 15)
  const topLocations = useMemo(() => {
    return options.locations.sort((a, b) => b.num_used - a.num_used).slice(0, 15);
  }, [options.locations]);

  // Get seniority options (sorted by usage)
  const seniorityOptions = useMemo(() => {
    return options.seniority.sort((a, b) => b.num_used - a.num_used);
  }, [options.seniority]);

  // Filter skills based on input
  const filteredSkills = useMemo(() => {
    const skillsToFilter = inputValue ? options.skills : topSkills;
    return skillsToFilter.filter(
      (skill) =>
        skill.name.toLowerCase().includes(inputValue.toLowerCase()) &&
        !filters.skills.includes(skill.name)
    );
  }, [options.skills, topSkills, inputValue, filters.skills]);

  // Filter locations based on input
  const filteredLocations = useMemo(() => {
    const locationsToFilter = inputValue ? options.locations : topLocations;
    return locationsToFilter.filter(
      (loc) =>
        loc.name.toLowerCase().includes(inputValue.toLowerCase()) &&
        !filters.locations.includes(loc.name)
    );
  }, [options.locations, topLocations, inputValue, filters.locations]);

  const addSkill = useCallback(
    (skill: string) => {
      if (!filters.skills.includes(skill)) {
        updateFilters({ skills: [...filters.skills, skill] });
      }
      setInputValue('');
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

  const toggleLevel = (level: string) => {
    const newLevels = filters.levels.includes(level)
      ? filters.levels.filter((l) => l !== level)
      : [...filters.levels, level];
    updateFilters({ levels: newLevels });
  };

  const toggleLocation = (location: string) => {
    const newLocations = filters.locations.includes(location)
      ? filters.locations.filter((l) => l !== location)
      : [...filters.locations, location];
    updateFilters({ locations: newLocations });
  };

  const toggleRemote = () => {
    updateFilters({ remote: !filters.remote });
  };

  const activeFilterCount =
    filters.skills.length +
    filters.levels.length +
    filters.locations.length +
    (filters.remote ? 1 : 0);

  // Find label for a seniority level
  const getSeniorityLabel = (value: string) => {
    const option = seniorityOptions.find((o) => o.name === value);
    return option?.name || value;
  };

  return (
    <div className="sticky top-16 z-40 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="w-full flex justify-center">
        <div className="w-full max-w-4xl px-6 py-4">
          {/* Search and Filters Row */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Search Input with Tags */}
            <div className="relative flex-1 min-w-[280px]">
              <div className="flex items-center gap-2 pl-4 pr-2 py-2 rounded-full border-2 border-primary/40 bg-background focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                {/* Search Icon */}
                <Search className="h-4 w-4 text-muted-foreground shrink-0" />

                {/* Tags and Input Container */}
                <div className="flex-1 flex flex-wrap items-center gap-2 min-w-0">
                  {/* Level Tags (Orange) */}
                  {filters.levels.map((level) => (
                    <span
                      key={`level-${level}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium bg-orange-500 text-white shrink-0"
                    >
                      {getSeniorityLabel(level)}
                      <button
                        type="button"
                        onClick={() => toggleLevel(level)}
                        className="hover:bg-white/20 rounded-full p-0.5"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </span>
                  ))}

                  {/* Location Tags (Light) */}
                  {filters.locations.map((location) => (
                    <span
                      key={`loc-${location}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium bg-muted text-foreground shrink-0"
                    >
                      {location}
                      <button
                        type="button"
                        onClick={() => toggleLocation(location)}
                        className="hover:bg-foreground/10 rounded-full p-0.5"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </span>
                  ))}

                  {/* Remote Tag (Orange outline) */}
                  {filters.remote && (
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium bg-orange-100 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400 shrink-0">
                      Remote
                      <button
                        type="button"
                        onClick={toggleRemote}
                        className="hover:bg-orange-200 dark:hover:bg-orange-500/30 rounded-full p-0.5"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </span>
                  )}

                  {/* Skill Tags (Dark/Green) */}
                  {filters.skills.map((skill) => (
                    <span
                      key={`skill-${skill}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium bg-emerald-600 text-white shrink-0"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkill(skill)}
                        className="hover:bg-white/20 rounded-full p-0.5"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </span>
                  ))}

                  {/* Text Input */}
                  <input
                    type="text"
                    placeholder={
                      activeFilterCount === 0 ? 'Search skills, locations...' : 'Add more...'
                    }
                    value={inputValue}
                    onChange={(e) => {
                      setInputValue(e.target.value);
                      setShowSuggestions(true);
                    }}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                    onKeyDown={handleKeyDown}
                    className="flex-1 min-w-[100px] bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground text-sm"
                  />
                </div>

                {/* Clear All / Search Button */}
                {activeFilterCount > 0 ? (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="shrink-0 w-8 h-8 rounded-full bg-foreground/10 hover:bg-foreground/20 flex items-center justify-center transition-colors"
                  >
                    <X className="h-4 w-4 text-foreground" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => inputValue.trim() && addSkill(inputValue.trim())}
                    className="shrink-0 w-10 h-10 rounded-full bg-primary hover:bg-primary/90 flex items-center justify-center transition-colors"
                  >
                    <Search className="h-5 w-5 text-primary-foreground" />
                  </button>
                )}
              </div>

              {/* Autocomplete dropdown */}
              {showSuggestions && (
                <div className="absolute top-full left-0 right-0 mt-3 z-50 bg-popover border border-border/50 rounded-2xl shadow-2xl overflow-hidden max-h-[420px] overflow-y-auto">
                  {optionsLoading ? (
                    <div className="flex items-center justify-center py-8 gap-2 text-muted-foreground">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span className="text-sm">Loading options...</span>
                    </div>
                  ) : (
                    <>
                      {/* Levels Section */}
                      {!inputValue &&
                        seniorityOptions.filter((o) => !filters.levels.includes(o.name)).length >
                          0 && (
                          <div className="py-2">
                            <div className="px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                              Experience Level
                            </div>
                            {seniorityOptions
                              .filter((o) => !filters.levels.includes(o.name))
                              .map((option) => (
                                <button
                                  key={option.name}
                                  onMouseDown={(e) => e.preventDefault()}
                                  onClick={() => toggleLevel(option.name)}
                                  className="w-full px-6 py-3.5 text-left hover:bg-accent transition-colors flex items-center gap-4"
                                >
                                  <span className="w-2.5 h-2.5 rounded-full bg-orange-500 shrink-0" />
                                  <span className="text-sm font-medium flex-1">{option.name}</span>
                                  <span className="text-xs text-muted-foreground">
                                    {formatCount(option.num_used)} jobs
                                  </span>
                                </button>
                              ))}
                          </div>
                        )}

                      {/* Locations Section */}
                      {filteredLocations.length > 0 && (
                        <div className="py-2 border-t border-border/50">
                          <div className="px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Location {inputValue && `matching "${inputValue}"`}
                          </div>
                          {filteredLocations.slice(0, 10).map((option) => (
                            <button
                              key={option.name}
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => toggleLocation(option.name)}
                              className="w-full px-6 py-3.5 text-left hover:bg-accent transition-colors flex items-center gap-4"
                            >
                              <span className="w-2.5 h-2.5 rounded-full bg-slate-400 shrink-0" />
                              <span className="text-sm font-medium flex-1">{option.name}</span>
                              <span className="text-xs text-muted-foreground">
                                {formatCount(option.num_used)} jobs
                              </span>
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Remote Option */}
                      {!inputValue && !filters.remote && (
                        <div className="py-2 border-t border-border/50">
                          <div className="px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Work Type
                          </div>
                          <button
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={toggleRemote}
                            className="w-full px-6 py-3.5 text-left hover:bg-accent transition-colors flex items-center gap-4"
                          >
                            <span className="w-2.5 h-2.5 rounded-full bg-orange-400 shrink-0" />
                            <span className="text-sm font-medium">Remote Only</span>
                          </button>
                        </div>
                      )}

                      {/* Skills Section */}
                      {filteredSkills.length > 0 && (
                        <div className="py-2 border-t border-border/50">
                          <div className="px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Skills {inputValue && `matching "${inputValue}"`}
                          </div>
                          {filteredSkills.slice(0, 15).map((skill) => (
                            <button
                              key={skill.name}
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => addSkill(skill.name)}
                              className="w-full px-6 py-3.5 text-left hover:bg-accent transition-colors flex items-center gap-4"
                            >
                              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
                              <span className="text-sm font-medium flex-1">{skill.name}</span>
                              <span className="text-xs text-muted-foreground">
                                {formatCount(skill.num_used)} jobs
                              </span>
                            </button>
                          ))}
                        </div>
                      )}

                      {/* No results message */}
                      {inputValue &&
                        filteredSkills.length === 0 &&
                        filteredLocations.length === 0 && (
                          <div className="py-8 text-center">
                            <p className="text-sm text-muted-foreground">
                              No matching skills or locations found
                            </p>
                            <button
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => addSkill(inputValue.trim())}
                              className="mt-2 text-sm text-primary hover:underline"
                            >
                              Add "{inputValue}" as custom skill
                            </button>
                          </div>
                        )}
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Results count */}
          <div className="mt-3 pt-3 border-t border-border/30">
            <p className="text-sm text-muted-foreground">
              {totalCount.toLocaleString()} opportunities found
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
