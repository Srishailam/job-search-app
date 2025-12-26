'use client';

import { MapPin, Building2, Heart, Clock } from 'lucide-react';
import { Job } from '@/types/job';
import { formatSalary, cn } from '@/lib/utils';
import { useBookmarks } from '@/contexts';

interface JobCardProps {
  job: Job;
  onClick: () => void;
}

// Helper to format time ago
function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMins < 60) return `${diffMins}m`;
  if (diffHours < 24) return `${diffHours}h`;
  if (diffDays < 7) return `${diffDays}d`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w`;
  return `${Math.floor(diffDays / 30)}mo`;
}

// Helper to get level badge class
function getLevelBadgeClass(level: string): string {
  const levelLower = level.toLowerCase();
  if (
    levelLower.includes('senior') ||
    levelLower.includes('principal') ||
    levelLower.includes('staff')
  ) {
    return 'badge-senior';
  }
  if (levelLower.includes('entry') || levelLower.includes('junior')) {
    return 'badge-entry';
  }
  return 'badge-mid';
}

// Helper to get focus badge class
function getFocusBadgeClass(focus: string): string {
  const focusLower = focus.toLowerCase();
  if (focusLower.includes('fullstack') || focusLower.includes('full stack')) {
    return 'badge-fullstack';
  }
  if (focusLower.includes('backend') || focusLower.includes('back end')) {
    return 'badge-backend';
  }
  return 'badge-mid';
}

export function JobCard({ job, onClick }: JobCardProps) {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const bookmarked = isBookmarked(job.job_handle);
  const salary = formatSalary(job.min_pay, job.max_pay);
  const timeAgo = formatTimeAgo(job.created_at);
  const primaryLevel = job.seniority?.[0] || 'Mid Level';
  const primaryFocus = job.focus?.[0];
  const displaySkills = job.skills?.slice(0, 4) || [];
  const industry = job.company.industry?.[0] || 'Technology';

  // Check if any location indicates remote
  const isRemote = job.locations?.some((loc) => loc.toLowerCase().includes('remote'));

  // Get primary location (non-remote)
  const primaryLocation =
    job.locations?.find((loc) => !loc.toLowerCase().includes('remote') && loc !== 'US') ||
    job.locations?.[0];

  return (
    <div
      className="group bg-white dark:bg-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700/50 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer mb-5"
      onClick={onClick}
    >
      <div className="flex items-start gap-5 p-6">
        {/* Company Logo */}
        <div className="shrink-0">
          {job.company.logo_url ? (
            <img
              src={job.company.logo_url}
              alt={job.company.profile_name}
              className="w-14 h-14 rounded-xl object-contain bg-muted p-2"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
                (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
              }}
            />
          ) : null}
          <div
            className={cn(
              'w-14 h-14 rounded-xl bg-muted flex items-center justify-center',
              job.company.logo_url && 'hidden'
            )}
          >
            <Building2 className="w-7 h-7 text-muted-foreground" />
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Company Info */}
          <div className="text-sm text-muted-foreground mb-1.5">
            <span>A company in </span>
            <span className="font-medium text-foreground">{industry}</span>
            {job.company.tagline && (
              <span className="hidden sm:inline">
                {' '}
                · {job.company.tagline.slice(0, 50)}
                {job.company.tagline.length > 50 ? '...' : ''}
              </span>
            )}
          </div>

          {/* Job Title */}
          <h3 className="font-semibold text-foreground text-lg mb-3 group-hover:text-primary transition-colors line-clamp-1">
            {job.title}
          </h3>

          {/* Tags Row */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Location */}
            {primaryLocation && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-sm font-medium location-tag">
                <MapPin className="w-3.5 h-3.5" />
                {primaryLocation}
              </span>
            )}

            {/* Remote Badge */}
            {isRemote && (
              <span className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-primary/10 text-primary">
                Remote
              </span>
            )}

            {/* US Badge */}
            {job.locations?.includes('US') && !primaryLocation?.includes('US') && (
              <span className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium location-tag">
                US
              </span>
            )}

            {/* Salary */}
            {salary !== 'Salary not specified' && (
              <span className="text-sm font-semibold salary-text">USD {salary} / year</span>
            )}
          </div>
        </div>

        {/* Right Section - Badges and Skills */}
        <div className="hidden md:flex flex-col items-end gap-3 shrink-0">
          {/* Level and Focus Badges */}
          <div className="flex items-center gap-2.5">
            <span
              className={cn(
                'px-3 py-1.5 rounded-md text-sm font-semibold',
                getLevelBadgeClass(primaryLevel)
              )}
            >
              {primaryLevel}
            </span>
            {primaryFocus && (
              <span
                className={cn(
                  'px-3 py-1.5 rounded-md text-sm font-semibold',
                  getFocusBadgeClass(primaryFocus)
                )}
              >
                {primaryFocus}
              </span>
            )}
          </div>

          {/* Skills */}
          {displaySkills.length > 0 && (
            <div className="flex flex-wrap justify-end gap-2 max-w-[300px]">
              {displaySkills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-md text-sm font-medium bg-muted text-muted-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Time and Bookmark */}
        <div className="flex flex-col items-end gap-3 shrink-0 ml-3">
          {/* Time */}
          <span className="text-sm text-muted-foreground whitespace-nowrap font-medium">
            {timeAgo}
          </span>

          {/* Bookmark */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleBookmark(job);
            }}
            className={cn(
              'p-2.5 rounded-full transition-all',
              bookmarked
                ? 'text-red-500 bg-red-50 hover:bg-red-100 dark:bg-red-500/10 dark:hover:bg-red-500/20'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground opacity-0 group-hover:opacity-100'
            )}
          >
            <Heart className={cn('h-5 w-5', bookmarked && 'fill-current')} />
          </button>
        </div>
      </div>
    </div>
  );
}
