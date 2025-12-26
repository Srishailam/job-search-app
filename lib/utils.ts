import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatSalary(min: number, max: number): string {
  if (min === 0 && max === 0) return 'Salary not specified';
  if (min === max) return `$${min}k`;
  return `$${min}k - $${max}k`;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
  return `${Math.floor(diffDays / 30)}mo ago`;
}

export function buildSearchUrl(filters: {
  skills?: string[];
  locations?: string[];
  levels?: string[];
  jobTypes?: string[];
  remote?: boolean;
  page?: number;
  limit?: number;
  sort?: string;
}): string {
  const params = new URLSearchParams();

  if (filters.skills && filters.skills.length > 0) {
    params.set('skills', `and:${filters.skills.join(',')}`);
  }

  if (filters.locations && filters.locations.length > 0) {
    params.set('locations', filters.locations.join('+'));
  }

  if (filters.levels && filters.levels.length > 0) {
    params.set('levels', filters.levels.join('+'));
  }

  if (filters.jobTypes && filters.jobTypes.length > 0) {
    params.set('job_types', filters.jobTypes.join(','));
  }

  if (filters.remote) {
    params.set('remote', 'true');
  }

  params.set('page', String(filters.page || 1));
  params.set('limit', String(filters.limit || 12));
  params.set('sort', filters.sort || 'rank');

  return params.toString();
}
