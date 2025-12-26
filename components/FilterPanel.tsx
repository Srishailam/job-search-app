'use client';

import { RotateCcw } from 'lucide-react';
import { Button, Checkbox, Switch } from '@/components/ui';
import { useSearch, useFilterOptions } from '@/contexts';
import { JOB_TYPE_OPTIONS } from '@/types/job';

export function FilterPanel() {
  const { filters, updateFilters, resetFilters } = useSearch();
  const { options } = useFilterOptions();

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

  const toggleJobType = (jobType: string) => {
    const newJobTypes = filters.jobTypes.includes(jobType)
      ? filters.jobTypes.filter((t) => t !== jobType)
      : [...filters.jobTypes, jobType];
    updateFilters({ jobTypes: newJobTypes });
  };

  const activeFilterCount =
    filters.skills.length +
    filters.levels.length +
    filters.locations.length +
    (filters.remote ? 1 : 0);

  // Get top seniority and location options
  const seniorityOptions = options.seniority.slice(0, 6);
  const locationOptions = options.locations.slice(0, 5);

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
      {/* Remote Toggle */}
      <div>
        <h4 className="text-sm font-medium mb-3">Work Type</h4>
        <div className="flex items-center gap-2">
          <Switch
            id="remote"
            checked={filters.remote}
            onCheckedChange={(checked) => updateFilters({ remote: checked })}
          />
          <label htmlFor="remote" className="text-sm cursor-pointer">
            Remote only
          </label>
        </div>
      </div>

      {/* Seniority Level */}
      <div>
        <h4 className="text-sm font-medium mb-3">Seniority</h4>
        <div className="space-y-2">
          {seniorityOptions.map((option) => (
            <div key={option.name} className="flex items-center space-x-2">
              <Checkbox
                id={`level-${option.name}`}
                checked={filters.levels.includes(option.name)}
                onCheckedChange={() => toggleLevel(option.name)}
              />
              <label htmlFor={`level-${option.name}`} className="text-sm cursor-pointer">
                {option.name}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Location */}
      <div>
        <h4 className="text-sm font-medium mb-3">Location</h4>
        <div className="space-y-2">
          {locationOptions.map((option) => (
            <div key={option.name} className="flex items-center space-x-2">
              <Checkbox
                id={`location-${option.name}`}
                checked={filters.locations.includes(option.name)}
                onCheckedChange={() => toggleLocation(option.name)}
              />
              <label htmlFor={`location-${option.name}`} className="text-sm cursor-pointer">
                {option.name}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Job Type */}
      <div>
        <h4 className="text-sm font-medium mb-3">Category</h4>
        <div className="space-y-2">
          {JOB_TYPE_OPTIONS.map((option) => (
            <div key={option.value} className="flex items-center space-x-2">
              <Checkbox
                id={`type-${option.value}`}
                checked={filters.jobTypes.includes(option.value)}
                onCheckedChange={() => toggleJobType(option.value)}
              />
              <label htmlFor={`type-${option.value}`} className="text-sm cursor-pointer">
                {option.label}
              </label>
            </div>
          ))}
        </div>

        {activeFilterCount > 0 && (
          <Button variant="ghost" size="sm" onClick={resetFilters} className="mt-4 -ml-2">
            <RotateCcw className="h-3.5 w-3.5 mr-1.5" />
            Reset all
          </Button>
        )}
      </div>
    </div>
  );
}
