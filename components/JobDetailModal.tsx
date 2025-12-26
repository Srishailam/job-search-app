'use client';

import {
  MapPin,
  DollarSign,
  Clock,
  Building2,
  ExternalLink,
  Briefcase,
  Globe,
  Heart,
} from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, Button } from '@/components/ui';
import { Job } from '@/types/job';
import { formatSalary, formatDate } from '@/lib/utils';
import { useBookmarks } from '@/contexts';
import { cn } from '@/lib/utils';

interface JobDetailModalProps {
  job: Job | null;
  isOpen: boolean;
  onClose: () => void;
}

export function JobDetailModal({ job, isOpen, onClose }: JobDetailModalProps) {
  const { isBookmarked, toggleBookmark } = useBookmarks();

  if (!job) return null;

  const salary = formatSalary(job.min_pay, job.max_pay);
  const postedDate = formatDate(job.created_at);
  const bookmarked = isBookmarked(job.job_handle);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg p-0 gap-0 overflow-hidden">
        {/* Header */}
        <div className="p-6 pb-4">
          <div className="flex items-start gap-4">
            {/* Company Logo */}
            <div className="shrink-0">
              {job.company.logo_url ? (
                <img
                  src={job.company.logo_url}
                  alt={job.company.profile_name}
                  className="w-14 h-14 rounded-2xl object-contain bg-muted p-2"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                    (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                  }}
                />
              ) : null}
              <div
                className={cn(
                  'w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center',
                  job.company.logo_url && 'hidden'
                )}
              >
                <Building2 className="w-7 h-7 text-primary" />
              </div>
            </div>

            {/* Title & Company */}
            <div className="flex-1 min-w-0 pr-8">
              <DialogTitle className="text-xl font-semibold text-foreground leading-tight">
                {job.title}
              </DialogTitle>
              <a
                href={job.company.career_url || `https://${job.company.domain_name}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-medium hover:underline mt-1 inline-block"
              >
                {job.company.profile_name}
              </a>
            </div>

            {/* Bookmark Button */}
            <button
              onClick={() => toggleBookmark(job)}
              className={cn(
                'absolute top-6 right-14 p-2 rounded-full transition-all',
                bookmarked
                  ? 'text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <Heart className={cn('h-5 w-5', bookmarked && 'fill-current')} />
            </button>
          </div>
        </div>

        {/* Info Grid */}
        <div className="px-6 pb-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span className="text-xs font-medium uppercase tracking-wide">Location</span>
              </div>
              <p className="text-sm font-medium pl-6">{job.locations?.join(', ') || 'Remote'}</p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-muted-foreground">
                <DollarSign className="h-4 w-4" />
                <span className="text-xs font-medium uppercase tracking-wide">Salary</span>
              </div>
              <p className="text-sm font-medium pl-6">{salary}</p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span className="text-xs font-medium uppercase tracking-wide">Posted</span>
              </div>
              <p className="text-sm font-medium pl-6">{postedDate}</p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Briefcase className="h-4 w-4" />
                <span className="text-xs font-medium uppercase tracking-wide">Level</span>
              </div>
              <p className="text-sm font-medium pl-6">
                {job.seniority?.join(', ') || 'Not specified'}
              </p>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="px-6 pb-6">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">
            Required Skills
          </h4>
          <div className="flex flex-wrap gap-2">
            {job.skills?.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 rounded-full text-xs font-medium bg-muted text-foreground"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Company Info */}
        <div className="px-6 pb-6">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">
            About the Company
          </h4>
          <div className="grid grid-cols-2 gap-4">
            {job.company.industry && job.company.industry.length > 0 && (
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Building2 className="h-4 w-4" />
                  <span className="text-xs font-medium">Industry</span>
                </div>
                <p className="text-sm pl-6">{job.company.industry.slice(0, 2).join(', ')}</p>
              </div>
            )}
            {job.company.domain_name && (
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Globe className="h-4 w-4" />
                  <span className="text-xs font-medium">Website</span>
                </div>
                <a
                  href={`https://${job.company.domain_name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline pl-6 block"
                >
                  {job.company.domain_name}
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Actions - Fixed Footer */}
        <div className="px-6 py-4 bg-muted/30 border-t border-border flex gap-3">
          <Button className="flex-1 h-11" onClick={() => window.open(job.url, '_blank')}>
            <ExternalLink className="h-4 w-4 mr-2" />
            Apply Now
          </Button>
          {job.company.career_url && (
            <Button
              variant="outline"
              className="flex-1 h-11"
              onClick={() => window.open(job.company.career_url, '_blank')}
            >
              View All Jobs
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
